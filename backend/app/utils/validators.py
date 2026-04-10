from __future__ import annotations

from marshmallow import Schema, ValidationError, fields, validate


class Dataset1Schema(Schema):
    temperature = fields.Float(required=True, validate=validate.Range(min=-20, max=150))
    pressure = fields.Float(required=True, validate=validate.Range(min=0, max=500))
    vibration = fields.Float(required=True, validate=validate.Range(min=0, max=100))
    humidity = fields.Float(required=True, validate=validate.Range(min=0, max=100))
    equipment_type = fields.String(
        required=True, validate=validate.OneOf(["Pump", "Turbine"])
    )
    location = fields.String(
        required=True,
        validate=validate.OneOf(["Chicago", "Houston", "New York", "San Francisco"]),
    )


class Dataset2Schema(Schema):
    temperature = fields.Float(required=True)
    air_temperature = fields.Float(required=True)
    rotational_speed = fields.Float(
        required=True, validate=validate.Range(min=0, max=3000)
    )
    torque = fields.Float(required=True, validate=validate.Range(min=0, max=100))
    tool_wear = fields.Float(required=True, validate=validate.Range(min=0, max=500))
    equipment_type = fields.String(required=True, validate=validate.OneOf(["L", "M"]))


def validate_payload(schema: Schema, payload: dict) -> dict:
    if not isinstance(payload, dict):
        raise ValidationError("Request payload must be a JSON object")
    return schema.load(payload)
