import numpy as np
from sklearn.preprocessing import StandardScaler

from app.models.preprocessor import build_dataset1_features, build_dataset2_features


def test_dataset1_feature_shape_and_onehot():
    scaler = StandardScaler()
    scaler.fit([[10, 100, 20, 40], [20, 110, 25, 45], [15, 90, 22, 50]])

    payload = {
        "temperature": 15,
        "pressure": 100,
        "vibration": 22,
        "humidity": 45,
        "equipment_type": "Pump",
        "location": "Houston",
    }

    features = build_dataset1_features(payload, scaler)
    assert features.shape == (1, 10)

    # Equipment encoding [Pump, Turbine]
    assert np.allclose(features[0, 4:6], [1.0, 0.0])
    # Location encoding [Chicago, Houston, New York, San Francisco]
    assert np.allclose(features[0, 6:10], [0.0, 1.0, 0.0, 0.0])


def test_dataset2_feature_shape_and_onehot():
    scaler = StandardScaler()
    scaler.fit(
        [
            [300, 295, 1200, 40, 60],
            [310, 298, 1500, 45, 120],
            [320, 300, 1700, 50, 200],
        ]
    )

    payload = {
        "temperature": 310,
        "air_temperature": 298,
        "rotational_speed": 1500,
        "torque": 45,
        "tool_wear": 120,
        "equipment_type": "M",
    }

    features = build_dataset2_features(payload, scaler)
    assert features.shape == (1, 7)

    # Equipment encoding [L, M]
    assert np.allclose(features[0, 5:7], [0.0, 1.0])
