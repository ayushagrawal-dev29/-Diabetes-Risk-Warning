from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import numpy as np
from pathlib import Path

app = Flask(__name__)
CORS(app)

# Model folder location
BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "models"

# Load trained models
gnb = joblib.load(MODEL_DIR / "gnb_model.pkl")
ann = joblib.load(MODEL_DIR / "ann_model.pkl")

# Load preprocessing pipeline
preprocessor = joblib.load(
    MODEL_DIR / "preprocessor.pkl"
)

# Required input features
features = [
    "gender",
    "age",
    "hypertension",
    "heart_disease",
    "smoking_history",
    "bmi",
    "HbA1c_level",
    "blood_glucose_level"
]

# Home route
@app.route("/", methods=["GET"])
def home():
    return "PredictX V2.0 API is running"


# Prediction route
@app.route("/predict", methods=["POST"])
def predict():

    try:
        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({
                "error": "Invalid JSON input"
            }), 400

        # Check required fields
        for feature in features:
            if feature not in data:
                return jsonify({
                    "error": f"Missing field: {feature}"
                }), 400

        # Prepare input
        patient = {
            "gender": data["gender"],
            "age": float(data["age"]),
            "hypertension": float(data["hypertension"]),
            "heart_disease": float(data["heart_disease"]),
            "smoking_history": data["smoking_history"],
            "bmi": float(data["bmi"]),
            "HbA1c_level": float(data["HbA1c_level"]),
            "blood_glucose_level": float(
                data["blood_glucose_level"]
            )
        }

        # Validate numerical inputs
        numerical = [
            "age",
            "hypertension",
            "heart_disease",
            "bmi",
            "HbA1c_level",
            "blood_glucose_level"
        ]

        for feature in numerical:
            value = patient[feature]

            if not np.isfinite(value) or value < 0:
                return jsonify({
                    "error": f"Invalid value: {feature}"
                }), 400

        # Validate categorical inputs
        if patient["gender"] not in [
            "Male", "Female", "Other"
        ]:
            return jsonify({
                "error": "Invalid gender"
            }), 400

        if patient["smoking_history"] not in [
            "never",
            "current",
            "former",
            "ever",
            "not current",
            "No Info"
        ]:
            return jsonify({
                "error": "Invalid smoking history"
            }), 400

        # Validate binary features
        for feature in ["hypertension", "heart_disease"]:
            if patient[feature] not in [0, 1]:
                return jsonify({
                    "error": f"{feature} must be 0 or 1"
                }), 400

        if patient["age"] > 120:
            return jsonify({
                "error": "Invalid age"
            }), 400

        for feature in [
            "bmi", "HbA1c_level", "blood_glucose_level"
        ]:
            if patient[feature] <= 0:
                return jsonify({
                    "error": f"{feature} must be positive"
                }), 400

        # Convert to DataFrame
        df = pd.DataFrame([patient], columns=features)

        # Apply preprocessing
        processed = preprocessor.transform(df)

        # Model predictions
        gnb_prediction = int(gnb.predict(processed)[0])
        ann_prediction = int(ann.predict(processed)[0])

        # Return results
        return jsonify({
            "GNB": gnb_prediction,
            "ANN": ann_prediction,

            "GNB_Result": (
                "Higher predicted risk"
                if gnb_prediction == 1
                else "Lower predicted risk"
            ),

            "ANN_Result": (
                "Higher predicted risk"
                if ann_prediction == 1
                else "Lower predicted risk"
            ),

            "disclaimer": (
                "Educational classification only. "
                "Not a medical diagnosis or validated "
                "future-risk prediction."
            )
        })

    except (ValueError, TypeError):
        return jsonify({
            "error": "Invalid input values"
        }), 400

    except Exception:
        app.logger.exception("Prediction failed")

        return jsonify({
            "error": "Prediction failed"
        }), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)