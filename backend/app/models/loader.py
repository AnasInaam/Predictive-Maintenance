from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
from typing import Any

import joblib

from app.config import AppConfig


@dataclass(frozen=True)
class ModelBundle:
    model_name: str
    algorithm: str
    model: Any
    scaler: Any
    model_version: str
    accuracy: float
    feature_names: list[str]
    use_cases: list[str]


@dataclass(frozen=True)
class ModelRegistry:
    dataset1: ModelBundle
    dataset2: ModelBundle


def _load_artifact(path: Path):
    if not path.exists():
        raise FileNotFoundError(f"Artifact not found: {path}")
    return joblib.load(path)


def load_models(config: AppConfig) -> ModelRegistry:
    dataset1_model = _load_artifact(config.model_dataset1_path)
    dataset2_model = _load_artifact(config.model_dataset2_path)
    dataset1_scaler = _load_artifact(config.scaler_dataset1_path)
    dataset2_scaler = _load_artifact(config.scaler_dataset2_path)

    dataset1_bundle = ModelBundle(
        model_name="dataset1",
        algorithm="SVM (RBF)",
        model=dataset1_model,
        scaler=dataset1_scaler,
        model_version=config.model_version_dataset1,
        accuracy=0.94,
        feature_names=[
            "Temperature",
            "Pressure",
            "Vibration",
            "Humidity",
            "Equipment_Type_Pump",
            "Equipment_Type_Turbine",
            "Location_Chicago",
            "Location_Houston",
            "Location_New York",
            "Location_San Francisco",
        ],
        use_cases=["Pumps", "Turbines", "HVAC"],
    )

    dataset2_bundle = ModelBundle(
        model_name="dataset2",
        algorithm="Random Forest",
        model=dataset2_model,
        scaler=dataset2_scaler,
        model_version=config.model_version_dataset2,
        accuracy=0.96,
        feature_names=[
            "Temperature",
            "Air_Temperature",
            "Rotational_Speed",
            "Torque",
            "Tool_Wear",
            "Equipment_Type_L",
            "Equipment_Type_M",
        ],
        use_cases=["CNC", "Motors", "Rotating equipment"],
    )

    return ModelRegistry(dataset1=dataset1_bundle, dataset2=dataset2_bundle)
