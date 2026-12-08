from flask import Flask, request, jsonify
from flask_cors import CORS
from pathlib import Path
import pandas as pd
import numpy as np
import joblib
import os

app = Flask(__name__)
CORS(app)

# Folder paths
BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "models"

# Load trained models
gnb = joblib.load(MODEL_DIR / "gnb_model.pkl")
ann = joblib.load(MODEL_DIR / "ann_model.pkl")
scaler = joblib.load(MODEL_DIR / "scaler.pkl")
imputer = joblib.load(MODEL_DIR / "imputer.pkl")

# Input features
features = list(imputer.feature_names_in_)

columns = [
    "Glucose",
    "BloodPressure",
    "SkinThickness",
    "Insulin",
    "BMI"
]

# Home route
@app.route("/", methods=["GET"])
def home():
    return "Diabetes Risk Warning API is running"


# Prediction route
@app.route("/predict", methods=["POST"])
def predict():

    try:
        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({
                "error": "Invalid JSON input"
            }), 400

        patient = pd.DataFrame(
            [[float(data[key]) for key in features]],
            columns=features
        )

        # Input validation
        if not np.isfinite(patient.to_numpy()).all():
            raise ValueError("Invalid input")

        if (patient < 0).any().any():
            raise ValueError("Negative input")

        if patient["Age"].iloc[0] < 21:
            raise ValueError("Age must be at least 21")

        # Data preprocessing
        patient[columns] = patient[columns].replace(
            0, np.nan
        )

        patient_imputed = imputer.transform(patient)

        patient_scaled = scaler.transform(
            patient_imputed
        )

        # GNB prediction
        gnb_result = int(
            gnb.predict(patient_scaled)[0]
        )

        # ANN prediction
        ann_result = int(
            ann.predict(patient_scaled)[0]
        )

        # Return response
        return jsonify({
            "GNB": gnb_result,
            "ANN": ann_result,

            "GNB_Result": "Higher predicted risk"
                if gnb_result == 1
                else "Lower predicted risk",

            "ANN_Result": "Higher predicted risk"
                if ann_result == 1
                else "Lower predicted risk",

            "disclaimer": "Educational use only. Not a diagnosis."
        })

    except (KeyError, ValueError, TypeError):
        return jsonify({
            "error": "Invalid patient details"
        }), 400


# Start server
if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000))
    )