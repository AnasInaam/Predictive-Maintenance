from dataclasses import dataclass

from app import create_app


class DummyScaler:
    def transform(self, values):
        return values


class DummyModel:
    def predict(self, features):
        return [1 if sum(features[0]) > 0 else 0]

    def predict_proba(self, features):
        pred = self.predict(features)[0]
        return [[0.1, 0.9] if pred == 1 else [0.9, 0.1]]


@dataclass
class DummyBundle:
    model: DummyModel
    scaler: DummyScaler
    model_version: str
    algorithm: str = "Dummy"
    accuracy: float = 1.0
    feature_names: list[str] = None
    use_cases: list[str] = None


@dataclass
class DummyRegistry:
    dataset1: DummyBundle
    dataset2: DummyBundle


def create_test_client():
    app = create_app(skip_model_load=True)
    app.testing = True

    dummy_bundle = DummyBundle(
        model=DummyModel(),
        scaler=DummyScaler(),
        model_version="test-1.0.0",
        feature_names=[],
        use_cases=[],
    )

    app.config["MODEL_REGISTRY"] = DummyRegistry(
        dataset1=dummy_bundle,
        dataset2=dummy_bundle,
    )
    return app.test_client()


def test_predict_dataset1_success():
    client = create_test_client()
    response = client.post(
        "/api/v1/predict/dataset1",
        json={
            "temperature": 75.5,
            "pressure": 250,
            "vibration": 45,
            "humidity": 60,
            "equipment_type": "Pump",
            "location": "Chicago",
        },
    )

    assert response.status_code == 200
    data = response.get_json()
    assert data["success"] is True
    assert "prediction" in data
    assert "confidence" in data
    assert "failure_probability" in data
    assert data["risk_level"] in {"Low", "Medium", "High"}
    assert isinstance(data["top_factors"], list)
    assert isinstance(data["suggestions"], list)


def test_predict_dataset2_success():
    client = create_test_client()
    response = client.post(
        "/api/v1/predict/dataset2",
        json={
            "temperature": 310.5,
            "air_temperature": 298.2,
            "rotational_speed": 1500,
            "torque": 45.6,
            "tool_wear": 120,
            "equipment_type": "M",
        },
    )

    assert response.status_code == 200
    data = response.get_json()
    assert data["success"] is True
    assert "prediction" in data
    assert "failure_probability" in data
    assert data["risk_level"] in {"Low", "Medium", "High"}
    assert isinstance(data["top_factors"], list)
    assert isinstance(data["suggestions"], list)


def test_predict_validation_error():
    client = create_test_client()
    response = client.post(
        "/api/v1/predict/dataset1",
        json={
            "temperature": 75.5,
            "pressure": 250,
        },
    )

    assert response.status_code == 400
    data = response.get_json()
    assert data["success"] is False
    assert "error" in data
