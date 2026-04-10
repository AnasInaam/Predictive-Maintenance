from __future__ import annotations

from datetime import datetime, timezone

from flask import Blueprint, current_app, jsonify, request

from app.models.preprocessor import (
    build_prediction_insights,
    build_dataset1_features,
    build_dataset2_features,
    run_prediction,
)
from app.utils.rate_limit import rate_limit
from app.utils.validators import Dataset1Schema, Dataset2Schema, validate_payload

predict_bp = Blueprint("predict", __name__)

_dataset1_schema = Dataset1Schema()
_dataset2_schema = Dataset2Schema()


def _prediction_payload(
    prediction: int,
    label: str,
    confidence: float,
    failure_probability: float,
    risk_level: str,
    top_factors: list[dict],
    suggestions: list[str],
    model_version: str,
):
    return {
        "success": True,
        "prediction": prediction,
        "prediction_label": label,
        "confidence": round(confidence, 4),
        "failure_probability": round(failure_probability, 4),
        "risk_level": risk_level,
        "top_factors": top_factors,
        "suggestions": suggestions,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "model_version": model_version,
    }


@predict_bp.post("/predict/dataset1")
@rate_limit("predict-dataset1")
def predict_dataset1():
    payload = request.get_json(silent=True) or {}
    validated = validate_payload(_dataset1_schema, payload)

    registry = current_app.config["MODEL_REGISTRY"]
    features = build_dataset1_features(validated, registry.dataset1.scaler)
    prediction, label, confidence, failure_probability = run_prediction(
        registry.dataset1.model, features
    )
    insights = build_prediction_insights(
        model_name="dataset1",
        payload=validated,
        model=registry.dataset1.model,
        scaler=registry.dataset1.scaler,
        features=features,
        failure_probability=failure_probability,
    )

    return jsonify(
        _prediction_payload(
            prediction=prediction,
            label=label,
            confidence=confidence,
            failure_probability=insights["failure_probability"],
            risk_level=insights["risk_level"],
            top_factors=insights["top_factors"],
            suggestions=insights["suggestions"],
            model_version=registry.dataset1.model_version,
        )
    )


@predict_bp.post("/predict/dataset2")
@rate_limit("predict-dataset2")
def predict_dataset2():
    payload = request.get_json(silent=True) or {}
    validated = validate_payload(_dataset2_schema, payload)

    registry = current_app.config["MODEL_REGISTRY"]
    features = build_dataset2_features(validated, registry.dataset2.scaler)
    prediction, label, confidence, failure_probability = run_prediction(
        registry.dataset2.model, features
    )
    insights = build_prediction_insights(
        model_name="dataset2",
        payload=validated,
        model=registry.dataset2.model,
        scaler=registry.dataset2.scaler,
        features=features,
        failure_probability=failure_probability,
    )

    return jsonify(
        _prediction_payload(
            prediction=prediction,
            label=label,
            confidence=confidence,
            failure_probability=insights["failure_probability"],
            risk_level=insights["risk_level"],
            top_factors=insights["top_factors"],
            suggestions=insights["suggestions"],
            model_version=registry.dataset2.model_version,
        )
    )
