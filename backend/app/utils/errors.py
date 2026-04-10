from __future__ import annotations

from dataclasses import dataclass
from typing import Any

from flask import Flask, jsonify
from marshmallow import ValidationError


@dataclass
class ApiError(Exception):
    message: str
    status_code: int = 400
    field: str | None = None


def register_error_handlers(app: Flask) -> None:
    @app.errorhandler(ApiError)
    def handle_api_error(error: ApiError):  # type: ignore[no-untyped-def]
        payload: dict[str, Any] = {"success": False, "error": error.message}
        if error.field:
            payload["field"] = error.field
        return jsonify(payload), error.status_code

    @app.errorhandler(ValidationError)
    def handle_validation_error(error: ValidationError):  # type: ignore[no-untyped-def]
        field_messages = error.messages if isinstance(error.messages, dict) else {}
        first_field = next(iter(field_messages.keys()), None)
        first_message = "Invalid input"

        if first_field:
            first_message = f"Invalid input: {first_field}"

        payload = {
            "success": False,
            "error": first_message,
            "details": field_messages,
        }

        if first_field:
            payload["field"] = first_field

        return jsonify(payload), 400

    @app.errorhandler(ValueError)
    def handle_value_error(error: ValueError):  # type: ignore[no-untyped-def]
        return jsonify({"success": False, "error": str(error)}), 400

    @app.errorhandler(Exception)
    def handle_unexpected_error(error: Exception):  # type: ignore[no-untyped-def]
        app.logger.exception("Unhandled server error", exc_info=error)
        return jsonify({"success": False, "error": "Internal server error"}), 500
