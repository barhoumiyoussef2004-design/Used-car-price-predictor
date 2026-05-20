# 🚗 Used Car Price Predictor

> Machine learning pipeline to predict used car prices from Craigslist listings — XGBoost model with R² = 0.869, served through a React + FastAPI web app.

---

## Overview

Used car prices are notoriously hard to estimate. This project builds an end-to-end ML pipeline on a large Craigslist dataset to predict vehicle prices based on features like year, manufacturer, odometer, condition, fuel type, and more.

The trained model is deployed behind a FastAPI backend and consumed by a React/Vite frontend, allowing real-time price predictions from a clean web interface.

---

## Tech Stack

| Layer | Technology |
|---|---|
| ML Model | XGBoost |
| Data Processing | Pandas, NumPy, Scikit-learn |
| Backend API | FastAPI, Uvicorn |
| Frontend | React, Vite |
| Serialization | Joblib |

---

## ML Pipeline

### Dataset
- Source: [Craigslist Used Cars Dataset](https://www.kaggle.com/datasets/austinreese/craigslist-carstrucks-data) (Kaggle)
- ~400,000 listings across the US
- Raw features: year, manufacturer, model, condition, cylinders, fuel, odometer, title status, transmission, drive, size, type, paint color, state

### Feature Engineering
- Dropped high-null and low-signal columns
- Clipped price outliers to a realistic range
- Encoded categorical features (one-hot / label encoding)
- Handled missing values via median/mode imputation
- Derived vehicle age from listing year

### Model
- **Algorithm**: XGBoost Regressor
- **Evaluation**: R² = **0.869** on the test set
- **Tuning**: Grid search over `n_estimators`, `max_depth`, `learning_rate`, `subsample`

### Known Limitations
- The `model` field (free-text) has low predictive value due to inconsistent user input. **Target encoding** is planned as a follow-up improvement.
- Predictions may be less accurate for rare or exotic vehicles with few training examples.

---

## Project Structure

```
used-car-price-predictor/
│
├── data/                   # Raw and processed datasets (not tracked)
├── notebooks/              # EDA and model training notebooks
├── model/
│   └── xgb_model.joblib    # Serialized trained model
│
├── backend/
│   ├── main.py             # FastAPI app and prediction endpoint
│   ├── model_utils.py      # Feature preprocessing logic
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── components/
│   └── package.json
│
└── README.md
```

---

## Getting Started

### Prerequisites
- Python 3.9+
- Node.js 18+

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

API will be available at `http://localhost:8000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App will be available at `http://localhost:5173`.

---

## API

**POST** `/predict`

```json
{
  "year": 2018,
  "manufacturer": "toyota",
  "condition": "good",
  "cylinders": "4 cylinders",
  "fuel": "gas",
  "odometer": 60000,
  "title_status": "clean",
  "transmission": "automatic",
  "drive": "fwd",
  "type": "sedan",
  "state": "ca"
}
```

**Response**

```json
{
  "predicted_price": 14350.0
}
```

---

## Results

| Metric | Value |
|---|---|
| R² Score | 0.869 |
| Dataset Size | ~400k listings |
| Target Variable | `price` (USD) |

---

## Roadmap

- [ ] Target encoding for the `model` feature
- [ ] SHAP values for prediction explainability
- [ ] Docker Compose for one-command deployment
- [ ] Model retraining pipeline with fresh data

---

## Author

**Youssef** — CS Engineering Student @ ENSI, Tunis  
[GitHub](https://github.com/yourusername) · [LinkedIn](https://linkedin.com/in/yourusername)

---

## License

This project is licensed under the MIT License.
