# 🌸 Iris Flower Prediction

A full-stack Machine Learning web application that predicts the species of an Iris flower using a Logistic Regression model trained with scikit-learn. The project features a FastAPI backend for model inference and a React frontend for user interaction.

## 🚀 Features

- Predicts Iris flower species from user-provided measurements
- Logistic Regression model trained on the Iris dataset
- Feature scaling using StandardScaler
- FastAPI REST API backend
- React frontend with Axios integration
- JSON-based API communication
- Input validation using Pydantic
- Cross-Origin Resource Sharing (CORS) configured for frontend-backend communication

---

## 🛠️ Tech Stack

### Backend
- Python
- FastAPI
- scikit-learn
- Joblib
- Pydantic

### Frontend
- React
- Axios
- HTML
- CSS

---

## 📂 Project Structure

```
Iris Flower Prediction Project/
│
├── iris-prediction-frontend/
│
├── main.py
├── model.py
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd iris-flower-prediction
```

---

### 2. Install Python dependencies

```bash
pip install fastapi uvicorn scikit-learn pandas numpy joblib
```

---

### 3. Generate the trained model

Before starting the API, generate the trained model and scaler by running:

```bash
python model.py
```

This creates:

- `model.pkl`
- `scaler.pkl`

These files are required before running the FastAPI server.

---

### 4. Start the FastAPI server

```bash
uvicorn main:app --reload
```

The backend will be available at:

```
http://127.0.0.1:8000
```

Swagger documentation:

```
http://127.0.0.1:8000/docs
```

---

### 5. Install frontend dependencies

Navigate to the frontend folder:

```bash
cd iris-prediction-frontend
```

Install packages:

```bash
npm install
```

---

### 6. Start the React application

```bash
npm run dev
```

The frontend will be available at:

```
http://localhost:5173
```

---

## 📡 API Endpoint

### POST `/predict`

Request Body

```json
{
    "sepalLength": 5.1,
    "sepalWidth": 3.5,
    "petalLength": 1.4,
    "petalWidth": 0.2
}
```

Response

```json
{
    "prediction": "Setosa"
}
```

---

## 🧠 Machine Learning Pipeline

1. Load the trained Logistic Regression model
2. Scale user inputs using StandardScaler
3. Predict the Iris flower species
4. Return the predicted class as a JSON response

---

## 📸 Demo

*(Add screenshots of the application here.)*

---

## 📈 Future Improvements

- Display prediction confidence
- Improved UI/UX
- Better input validation
- Error handling
- Deploy backend and frontend
- Docker support

---

## 👨‍💻 Author

**Achyuth**

Built as a learning project to understand Machine Learning deployment using FastAPI and React.