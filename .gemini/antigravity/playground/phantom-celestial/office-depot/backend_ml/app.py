from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import joblib
import pandas as pd
import os

app = FastAPI(title="Office DEPOT ML API", version="1.0.0")

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all for dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the trained model
MODEL_PATH = "models/price_model.pkl"
try:
    if os.path.exists(MODEL_PATH):
        model = joblib.load(MODEL_PATH)
        print("Model loaded successfully.")
    else:
        model = None
        print(f"Warning: Model not found at {MODEL_PATH}. Train it first.")
except Exception as e:
    model = None
    print(f"Error loading model: {e}")

class LaptopFeatures(BaseModel):
    brand: str
    cpu: str
    ram_gb: int
    storage_gb: int
    age_years: float
    condition: int

@app.get("/")
def read_root():
    return {"status": "Office DEPOT ML API is running!"}

@app.post("/predict-price")
def predict_price(features: LaptopFeatures):
    if model is None:
        raise HTTPException(status_code=503, detail="Model is not loaded or trained yet.")
    
    try:
        # Convert input to DataFrame
        data = pd.DataFrame([{
            'brand': features.brand,
            'cpu': features.cpu,
            'ram_gb': features.ram_gb,
            'storage_gb': features.storage_gb,
            'age_years': features.age_years,
            'condition': features.condition
        }])
        
        # Predict
        prediction = model.predict(data)[0]
        
        return {
            "predicted_price_inr": round(prediction, 2),
            "currency": "INR",
            "message": "Fair market price calculation successful"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
