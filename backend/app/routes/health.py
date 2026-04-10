from __future__ import annotations

from datetime import datetime, timezone

from flask import Blueprint, current_app, jsonify

health_bp = Blueprint("health", __name__)


@health_bp.get("/health")
def health_check():
    started_at = current_app.config["STARTED_AT"]
    uptime = int((datetime.now(timezone.utc) - started_at).total_seconds())

    return jsonify(
        {
            "status": "healthy",
            "models_loaded": ["dataset1", "dataset2"],
            "uptime": uptime,
        }
    )


@health_bp.get("/models/info")
def models_info():
    registry = current_app.config["MODEL_REGISTRY"]

    return jsonify(
        {
            "dataset1": {
                "algorithm": registry.dataset1.algorithm,
                "accuracy": registry.dataset1.accuracy,
                "features": registry.dataset1.feature_names,
                "last_trained": "2024-01-01",
                "use_cases": registry.dataset1.use_cases,
            },
            "dataset2": {
                "algorithm": registry.dataset2.algorithm,
                "accuracy": registry.dataset2.accuracy,
                "features": registry.dataset2.feature_names,
                "last_trained": "2024-01-01",
                "use_cases": registry.dataset2.use_cases,
            },
        }
    )
