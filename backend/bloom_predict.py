# backend/bloom_predict.py
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from xgboost import XGBRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_absolute_error
import joblib
import os
import numpy as np
import random

# -------------------------
# Train Hybrid Model (from your original code)
# -------------------------
def train_hybrid_model(df):
    df["bloom_index"] = (
        0.35 * df["precip_imerg"]
        + 0.25 * df["precip_gpm"]
        + 0.25 * df["T2M"]
        - 0.15 * df["RH2M"]
        + 0.3 * df["soil_moisture"]
    )

    X = df[["precip_imerg", "precip_gpm", "T2M", "RH2M", "soil_moisture"]]
    y = df["bloom_index"]

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    rf = RandomForestRegressor(n_estimators=200, random_state=42)
    xgb = XGBRegressor(n_estimators=300, learning_rate=0.05, max_depth=6)

    rf.fit(X_train, y_train)
    xgb.fit(X_train, y_train)

    y_pred = 0.6 * rf.predict(X_test) + 0.4 * xgb.predict(X_test)

    print("🌿 Hybrid Model Evaluation")
    print(f"R²: {r2_score(y_test, y_pred):.3f}")
    print(f"MAE: {mean_absolute_error(y_test, y_pred):.3f}")

    os.makedirs("results", exist_ok=True)
    joblib.dump(rf, "results/random_forest_model.pkl")
    joblib.dump(xgb, "results/xgboost_model.pkl")

    df["bloom_pred"] = 0.6 * rf.predict(X) + 0.4 * xgb.predict(X)
    df.to_csv("results/bloom_predictions.csv", index=False)
    return df


# -------------------------
# Real-time Prediction (used by backend)
# -------------------------
def predict_bloom(lat, lon):
    """
    Simulate a bloom prediction for a given lat/lon.
    In a real app, you'd load weather + satellite features.
    """
    # Optionally, load your saved models if available
    rf_path = "results/random_forest_model.pkl"
    xgb_path = "results/xgboost_model.pkl"

    if os.path.exists(rf_path) and os.path.exists(xgb_path):
        rf = joblib.load(rf_path)
        xgb = joblib.load(xgb_path)
        # Random demo features
        sample = np.array([[random.uniform(0, 50), random.uniform(0, 50),
                            random.uniform(10, 35), random.uniform(30, 90),
                            random.uniform(0.1, 0.5)]])
        hybrid_pred = 0.6 * rf.predict(sample) + 0.4 * xgb.predict(sample)
        return round(float(hybrid_pred[0]), 2)
    else:
        # Fallback: simple simulated output
        simulated = (lat + lon) % 100 / 10
        return round(simulated, 2)
