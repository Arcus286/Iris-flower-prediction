from fastapi import FastAPI
from pydantic import BaseModel
import joblib
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"]     
)

@app.get("/")
def greet():
    return "Hello, how are you"

class Iris_dimensions(BaseModel):
    sepalLength: float
    sepalWidth: float
    petalLength: float
    petalWidth: float

model = joblib.load("model.pkl")
scaler = joblib.load("scaler.pkl")

@app.post("/predict")
def prediction(iris_dimensions: Iris_dimensions):
    values_scaled = scaler.transform([[iris_dimensions.sepalLength,iris_dimensions.sepalWidth,iris_dimensions.petalLength,iris_dimensions.petalWidth]])
    prediction = model.predict(values_scaled)
    classes = ["Setosa","Versicolor","Virginica"]
    return {
        "prediction": classes[prediction[0]]
    }
    