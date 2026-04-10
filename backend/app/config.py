from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path


@dataclass(frozen=True)
class AppConfig:
    api_prefix: str
    app_env: str
    debug: bool
    cors_origins: list[str]
    model_dir: Path
    model_dataset1_file: str
    model_dataset2_file: str
    scaler_dataset1_file: str
    scaler_dataset2_file: str
    model_version_dataset1: str
    model_version_dataset2: str
    rate_limit_requests: int
    rate_limit_window_seconds: int
    log_level: str

    @property
    def model_dataset1_path(self) -> Path:
        return self.model_dir / self.model_dataset1_file

    @property
    def model_dataset2_path(self) -> Path:
        return self.model_dir / self.model_dataset2_file

    @property
    def scaler_dataset1_path(self) -> Path:
        return self.model_dir / self.scaler_dataset1_file

    @property
    def scaler_dataset2_path(self) -> Path:
        return self.model_dir / self.scaler_dataset2_file


def _parse_origins(raw_origins: str) -> list[str]:
    values = [value.strip() for value in raw_origins.split(",") if value.strip()]
    return values if values else ["*"]


def load_config() -> AppConfig:
    backend_root = Path(__file__).resolve().parents[1]
    default_model_dir = backend_root / "ml_models"

    return AppConfig(
        api_prefix=os.getenv("API_PREFIX", "/api/v1"),
        app_env=os.getenv("FLASK_ENV", "development"),
        debug=os.getenv("FLASK_DEBUG", "0") in {"1", "true", "True"},
        cors_origins=_parse_origins(os.getenv("CORS_ORIGINS", "*")),
        model_dir=Path(os.getenv("MODEL_PATH", str(default_model_dir))).resolve(),
        model_dataset1_file=os.getenv("MODEL_DATASET1_FILE", "model_dataset1_svm.pkl"),
        model_dataset2_file=os.getenv("MODEL_DATASET2_FILE", "model_dataset2_rf.pkl"),
        scaler_dataset1_file=os.getenv("SCALER_DATASET1_FILE", "scaler_dataset1.pkl"),
        scaler_dataset2_file=os.getenv("SCALER_DATASET2_FILE", "scaler_dataset2.pkl"),
        model_version_dataset1=os.getenv("MODEL_DATASET1_VERSION", "1.0.0"),
        model_version_dataset2=os.getenv("MODEL_DATASET2_VERSION", "1.0.0"),
        rate_limit_requests=int(os.getenv("RATE_LIMIT_REQUESTS", "60")),
        rate_limit_window_seconds=int(os.getenv("RATE_LIMIT_WINDOW_SECONDS", "60")),
        log_level=os.getenv("LOG_LEVEL", "INFO"),
    )
