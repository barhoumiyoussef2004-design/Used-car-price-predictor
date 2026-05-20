from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pickle
import numpy as np
import pandas as pd
from difflib import get_close_matches

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

with open("model/xgboost_model.pkl", "rb") as f:
    model = pickle.load(f)
with open("model/label_encoders.pkl", "rb") as f:
    le_dict = pickle.load(f)
with open("model/feature_columns.pkl", "rb") as f:
    feature_columns = pickle.load(f)

LUXURY_BRANDS = {
    "porsche":       {"floor": 40000,  "warning": True},
    "ferrari":       {"floor": 100000, "warning": True},
    "lamborghini":   {"floor": 120000, "warning": True},
    "aston-martin":  {"floor": 60000,  "warning": True},
    "bentley":       {"floor": 70000,  "warning": True},
    "maserati":      {"floor": 30000,  "warning": True},
    "rolls-royce":   {"floor": 150000, "warning": True},
    "land rover":    {"floor": 25000,  "warning": True},
    "tesla":         {"floor": 25000,  "warning": False},
    "bmw":           {"floor": 10000,  "warning": False},
    "mercedes-benz": {"floor": 10000,  "warning": False},
    "audi":          {"floor": 8000,   "warning": False},
    "lexus":         {"floor": 8000,   "warning": False},
    "jaguar":        {"floor": 8000,   "warning": True},
    "genesis":       {"floor": 8000,   "warning": False},
    "infiniti":      {"floor": 5000,   "warning": False},
    "acura":         {"floor": 5000,   "warning": False},
    "lincoln":       {"floor": 5000,   "warning": False},
    "cadillac":      {"floor": 5000,   "warning": False},
}

def fuzzy_encode(le, value: str) -> int:
    value = value.lower().strip()
    classes = list(le.classes_)
    if value in classes:
        return le.transform([value])[0]
    matches = get_close_matches(value, classes, n=1, cutoff=0.4)
    if matches:
        return le.transform([matches[0]])[0]
    for cls in classes:
        if value in cls or cls in value:
            return le.transform([cls])[0]
    return le.transform([classes[0]])[0]

class CarInput(BaseModel):
    year: int
    odometer: float
    manufacturer: str
    model: str
    condition: str
    cylinders: str
    fuel: str
    transmission: str
    drive: str
    type: str
    title_status: str
    state: str
    region: str
    paint_color: str

@app.get("/")
def root():
    return {"status": "ok"}

@app.post("/predict")
def predict(car: CarInput):
    data = car.dict()
    data['age'] = 2025 - data['year']

    df = pd.DataFrame([data])

    for col in df.select_dtypes(include='object').columns:
        if col in le_dict:
            le = le_dict[col]
            df[col] = fuzzy_encode(le, str(df[col].iloc[0]))

    df = df[feature_columns]
    log_pred = model.predict(df)
    price = float(np.expm1(log_pred)[0])

    manufacturer = car.manufacturer.lower().strip()
    warning = None
    floor_applied = False

    if manufacturer in LUXURY_BRANDS:
        brand_info = LUXURY_BRANDS[manufacturer]
        floor = brand_info["floor"]
        if price < floor:
            price = floor
            floor_applied = True
        if brand_info["warning"]:
            warning = (
                f"{car.manufacturer.title()} vehicles are underrepresented in our training data "
                f"(Craigslist has very few luxury listings). This prediction may be less accurate — "
                f"we recommend cross-checking with KBB or a dealership."
            )

    return {
        "predicted_price": round(price, 2),
        "formatted": f"${price:,.0f}",
        "floor_applied": floor_applied,
        "warning": warning,
    }
