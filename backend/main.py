from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
from backend.bloom_predict import train_hybrid_model

app = FastAPI()

# Allow frontend (localhost:5173–5179)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Bloom AI backend is running!"}

@app.post("/api/predict")
async def predict(request: Request):
    try:
        data = await request.json()
        lat = data.get("latitude")
        lon = data.get("longitude")

        # Example synthetic data for demo
        df = pd.DataFrame({
            "precip_imerg": [0.8],
            "precip_gpm": [0.7],
            "T2M": [28.5],
            "RH2M": [75],
            "soil_moisture": [0.45]
        })

        result_df = train_hybrid_model(df)
        prediction = float(result_df["bloom_pred"].iloc[0])

        return {"bloom_prediction": prediction, "lat": lat, "lon": lon}
    except Exception as e:
        print("❌ Prediction error:", e)
        return {"error": str(e)}