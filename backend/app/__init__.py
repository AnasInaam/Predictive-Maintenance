from __future__ import annotations

from datetime import datetime, timezone

from dotenv import load_dotenv
from flask import Flask
from flask_cors import CORS

from app.config import AppConfig, load_config
from app.models.loader import load_models
from app.routes import health_bp, predict_bp
from app.utils.errors import register_error_handlers
from app.utils.logging_utils import configure_logging


def create_app(test_config: AppConfig | None = None, skip_model_load: bool = False) -> Flask:
    load_dotenv()
    config = test_config or load_config()

    configure_logging(config.log_level)

    app = Flask(__name__)
    app.config["APP_CONFIG"] = config
    app.config["STARTED_AT"] = datetime.now(timezone.utc)

    CORS(app, resources={rf"{config.api_prefix}/*": {"origins": config.cors_origins}})

    if skip_model_load:
        app.config["MODEL_REGISTRY"] = None
    else:
        app.config["MODEL_REGISTRY"] = load_models(config)

    app.register_blueprint(health_bp, url_prefix=config.api_prefix)
    app.register_blueprint(predict_bp, url_prefix=config.api_prefix)

    register_error_handlers(app)

    return app
