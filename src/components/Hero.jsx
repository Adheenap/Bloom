import React, { useState } from "react";

const Hero = () => {
  const [status, setStatus] = useState("");
  const [coords, setCoords] = useState(null);

  const fetchPrediction = async (latitude, longitude) => {
    setStatus("🔄 Predicting...");

    try {
      const response = await fetch("http://localhost:8000/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ latitude, longitude }),
      });

      if (!response.ok) {
        throw new Error("Backend error");
      }

      const data = await response.json();

      if (data.prediction !== undefined) {
        setStatus(`🌸 Predicted bloom index: ${data.prediction.toFixed(3)}`);
      } else {
        setStatus("⚠️ No prediction received from backend.");
      }
    } catch (error) {
      console.error("Prediction error:", error);
      setStatus("❌ Failed to connect to backend.");
    }
  };

  const handlePredict = () => {
    setStatus("📍 Fetching location...");

    if (!navigator.geolocation) {
      setStatus("❌ Geolocation not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCoords({ latitude, longitude });
        fetchPrediction(latitude, longitude);
      },
      (error) => {
        console.warn("Geolocation error:", error);
        setStatus("❌ Location access denied.");
      }
    );
  };

  return (
    <div className="text-center mt-20">
      <h1 className="text-2xl font-semibold text-blue-700 mb-6">
        Predict local plant bloom patterns using AI & satellite data.
      </h1>

      <button
        onClick={handlePredict}
        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full shadow-lg"
      >
        🌼 Predict Bloom at My Location
      </button>

      {status && (
        <p className="mt-6 text-lg text-blue-800 font-medium">{status}</p>
      )}

      {coords && (
        <p className="text-sm text-gray-500">
          Lat: {coords.latitude.toFixed(4)}, Lon: {coords.longitude.toFixed(4)}
        </p>
      )}
    </div>
  );
};

export default Hero;










































































































