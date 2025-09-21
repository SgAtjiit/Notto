from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import numpy as np
from fastapi.middleware.cors import CORSMiddleware
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app = FastAPI(title="House Price Prediction")
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  
    allow_credentials=True,
    allow_methods=["*"],    
    allow_headers=["*"],     
)
class HouseFeatures(BaseModel):
    area_num: float
    bedRoom_num: int
    bathroom_num: int
    balcony_num: int
    facing: str
    age: str
    location: str
model = joblib.load("model/model.pkl")
facing_le = joblib.load("model/facing_encoder.pkl")
address_le = joblib.load("model/address_encoder.pkl")
age_le = joblib.load("model/age_encoder.pkl")
@app.post("/predict")
def predict_price(features: HouseFeatures):
    facing_encoded = int(facing_le.transform([features.facing])[0])
    address_encoded = int(address_le.transform([features.location])[0])
    age_encoded = int(age_le.transform([features.age])[0])
    x = np.array([[
        features.area_num,
        features.bedRoom_num,
        features.bathroom_num,
        features.balcony_num,
        facing_encoded,
        age_encoded,
        address_encoded
    ]])
    predicted_price = model.predict(x)[0]
    
    # Return JSON response
    return {"predicted_price": float(predicted_price)}
