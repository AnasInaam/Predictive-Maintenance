from __future__ import annotations

import numpy as np

from app.utils.errors import ApiError


DATASET1_EQUIPMENT = ["Pump", "Turbine"]
DATASET1_LOCATIONS = ["Chicago", "Houston", "New York", "San Francisco"]
DATASET2_EQUIPMENT = ["L", "M"]

DATASET1_NUMERIC_FEATURES = ["Temperature", "Pressure", "Vibration", "Humidity"]
DATASET2_NUMERIC_FEATURES = [
    "Temperature",
    "Air Temperature",
    "Rotational Speed",
    "Torque",
    "Tool Wear",
]


def _failure_probability_from_model(model, features: np.ndarray, predicted_class: int) -> float:
    if hasattr(model, "predict_proba"):
        proba = model.predict_proba(features)[0]
        if len(proba) > 1:
            return float(proba[1])
        return float(proba[predicted_class])

    if hasattr(model, "decision_function"):
        score = float(model.decision_function(features)[0])
        return max(0.0, min(1.0, 1.0 / (1.0 + np.exp(-score))))

    return float(predicted_class)


def _normalize(values: list[float]) -> list[float]:
    total = sum(values)
    if total <= 0:
        return [1.0 / len(values)] * len(values)
    return [value / total for value in values]


def _risk_level(failure_probability: float) -> str:
    if failure_probability < 0.3:
        return "Low"
    if failure_probability < 0.7:
        return "Medium"
    return "High"


def _z_scores(values: list[float], scaler) -> np.ndarray:
    if hasattr(scaler, "mean_") and hasattr(scaler, "scale_"):
        mean = np.array(scaler.mean_[: len(values)], dtype=float)
        scale = np.array(scaler.scale_[: len(values)], dtype=float)
        safe_scale = np.where(scale == 0, 1.0, scale)
        return (np.array(values, dtype=float) - mean) / safe_scale
    return np.array(values, dtype=float)


def _factor_sentence(feature: str, contribution: float, direction: str) -> str:
    label = feature.lower()
    if direction == "high":
        return f"High {label} contributed {contribution:.1f}% to failure risk."
    if direction == "low":
        return f"Low {label} contributed {contribution:.1f}% to failure risk."
    return f"{feature} contributed {contribution:.1f}% to failure risk."


def _dataset1_factor_scores(payload: dict, scaler) -> list[dict]:
    numeric_values = [
        float(payload["temperature"]),
        float(payload["pressure"]),
        float(payload["vibration"]),
        float(payload["humidity"]),
    ]
    numeric_z = _z_scores(numeric_values, scaler)

    scored: list[tuple[str, float, str]] = []
    for index, feature in enumerate(DATASET1_NUMERIC_FEATURES):
        direction = "high" if numeric_z[index] >= 0 else "low"
        scored.append((feature, float(abs(numeric_z[index])), direction))

    scored.append((f"Equipment Type ({payload['equipment_type']})", 0.55, "context"))
    scored.append((f"Location ({payload['location']})", 0.45, "context"))

    normalized = _normalize([item[1] for item in scored])
    merged = [
        (scored[idx][0], normalized[idx], scored[idx][2])
        for idx in range(len(scored))
    ]
    top_factors = sorted(merged, key=lambda item: item[1], reverse=True)[:3]

    return [
        {
            "feature": feature,
            "contribution": round(weight * 100, 1),
            "summary": _factor_sentence(feature, weight * 100, direction),
        }
        for feature, weight, direction in top_factors
    ]


def _dataset2_factor_scores(payload: dict, features: np.ndarray, model) -> list[dict]:
    numeric_values = [
        float(payload["temperature"]),
        float(payload["air_temperature"]),
        float(payload["rotational_speed"]),
        float(payload["torque"]),
        float(payload["tool_wear"]),
    ]

    if hasattr(model, "feature_importances_"):
        importances = np.array(model.feature_importances_, dtype=float)
    else:
        importances = np.ones(features.shape[1], dtype=float)

    feature_magnitude = np.abs(features[0])
    weighted = (feature_magnitude * importances).tolist()
    normalized = _normalize(weighted)

    names = DATASET2_NUMERIC_FEATURES + ["Equipment Type (L)", "Equipment Type (M)"]
    top_indexes = sorted(range(len(normalized)), key=lambda idx: normalized[idx], reverse=True)[:3]

    factors = []
    for idx in top_indexes:
        feature = names[idx]
        contribution = normalized[idx] * 100

        direction = "context"
        if idx < len(numeric_values):
            direction = "high" if features[0, idx] >= 0 else "low"
        elif idx == 5 and payload["equipment_type"] == "L":
            direction = "context"
        elif idx == 6 and payload["equipment_type"] == "M":
            direction = "context"

        factors.append(
            {
                "feature": feature,
                "contribution": round(contribution, 1),
                "summary": _factor_sentence(feature, contribution, direction),
            }
        )

    return factors


def _dataset1_suggestions(payload: dict, risk_level: str) -> list[str]:
    suggestions: list[str] = []

    if payload["temperature"] > 90:
        suggestions.append("Reduce temperature below 80 degC by improving cooling flow.")
    if payload["pressure"] > 320:
        suggestions.append("Lower pressure spikes and inspect pressure relief valve calibration.")
    if payload["vibration"] > 55:
        suggestions.append("Vibration is elevated. Check shaft alignment and bearing wear.")
    if payload["humidity"] > 75:
        suggestions.append("Reduce ambient humidity to prevent sensor drift and corrosion.")

    if risk_level == "High":
        suggestions.append("Schedule immediate maintenance inspection within the next shift.")
    elif risk_level == "Medium":
        suggestions.append("Increase monitoring frequency and plan preventive maintenance.")

    if not suggestions:
        suggestions.append("Current readings are stable. Continue routine preventive checks.")

    return suggestions[:4]


def _dataset2_suggestions(payload: dict, risk_level: str) -> list[str]:
    suggestions: list[str] = []

    if payload["temperature"] > 280:
        suggestions.append("Reduce temperature below 280 degC to lower thermal stress.")
    if payload["tool_wear"] > 200:
        suggestions.append("Tool wear is high. Schedule tool replacement or regrinding.")
    if payload["torque"] > 70:
        suggestions.append("Torque is high. Reduce load or optimize feed rate settings.")
    if payload["rotational_speed"] > 2200:
        suggestions.append("High RPM detected. Inspect bearings and lubrication system.")
    if payload["air_temperature"] > 305:
        suggestions.append("Improve ambient cooling around the equipment enclosure.")

    if risk_level == "High":
        suggestions.append("High risk detected. Trigger maintenance workflow immediately.")
    elif risk_level == "Medium":
        suggestions.append("Medium risk detected. Plan maintenance within 24-48 hours.")

    if not suggestions:
        suggestions.append("System looks healthy. Maintain standard preventive schedule.")

    return suggestions[:4]


def build_prediction_insights(
    model_name: str,
    payload: dict,
    model,
    scaler,
    features: np.ndarray,
    failure_probability: float,
) -> dict:
    risk_level = _risk_level(failure_probability)

    if model_name == "dataset1":
        top_factors = _dataset1_factor_scores(payload, scaler)
        suggestions = _dataset1_suggestions(payload, risk_level)
    else:
        top_factors = _dataset2_factor_scores(payload, features, model)
        suggestions = _dataset2_suggestions(payload, risk_level)

    return {
        "failure_probability": round(failure_probability, 4),
        "risk_level": risk_level,
        "top_factors": top_factors,
        "suggestions": suggestions,
    }


def _confidence_from_model(model, features: np.ndarray, predicted_class: int) -> float:
    failure_probability = _failure_probability_from_model(model, features, predicted_class)
    if predicted_class == 1:
        return failure_probability
    return 1.0 - failure_probability


def build_dataset1_features(payload: dict, scaler) -> np.ndarray:
    numeric = np.array(
        [
            payload["temperature"],
            payload["pressure"],
            payload["vibration"],
            payload["humidity"],
        ],
        dtype=float,
    )

    scaled_numeric = scaler.transform([numeric])[0]

    equipment = payload["equipment_type"]
    location = payload["location"]

    if equipment not in DATASET1_EQUIPMENT:
        raise ApiError("Invalid equipment_type", field="equipment_type")
    if location not in DATASET1_LOCATIONS:
        raise ApiError("Invalid location", field="location")

    encoded_equipment = [1.0 if equipment == value else 0.0 for value in DATASET1_EQUIPMENT]
    encoded_location = [1.0 if location == value else 0.0 for value in DATASET1_LOCATIONS]

    final_features = np.concatenate([scaled_numeric, encoded_equipment, encoded_location])
    return final_features.reshape(1, -1)


def build_dataset2_features(payload: dict, scaler) -> np.ndarray:
    numeric = np.array(
        [
            payload["temperature"],
            payload["air_temperature"],
            payload["rotational_speed"],
            payload["torque"],
            payload["tool_wear"],
        ],
        dtype=float,
    )

    scaled_numeric = scaler.transform([numeric])[0]
    equipment = payload["equipment_type"]

    if equipment not in DATASET2_EQUIPMENT:
        raise ApiError("Invalid equipment_type", field="equipment_type")

    encoded_equipment = [1.0 if equipment == value else 0.0 for value in DATASET2_EQUIPMENT]
    final_features = np.concatenate([scaled_numeric, encoded_equipment])
    return final_features.reshape(1, -1)


def run_prediction(model, features: np.ndarray) -> tuple[int, str, float, float]:
    prediction_value = int(model.predict(features)[0])
    label = "Operational" if prediction_value == 0 else "Faulty"
    failure_probability = _failure_probability_from_model(model, features, prediction_value)
    confidence = _confidence_from_model(model, features, prediction_value)
    return prediction_value, label, confidence, failure_probability
