import { useState } from 'react'
import axios from "axios"
import './App.css'

function App() {
  const [sepalLength,setSepalLength] = useState(0);
  const [sepalWidth,setSepalWidth] = useState(0);
  const [petalLength,setPetalLength] = useState(0);
  const [petalWidth,setPetalWidth] = useState(0);
  const [result,setResult] = useState("");

  function sepalLengthChanged(e){
    setSepalLength(e.target.value);
  }

  function sepalWidthChanged(e){
    setSepalWidth(e.target.value);
  }

  function petalLengthChanged(e){
    setPetalLength(e.target.value);
  }
  
  function petalWidthChanged(e){
    setPetalWidth(e.target.value);
  }

  async function make_prediction() {
    const response = await axios.post("http://127.0.0.1:8000/predict",{
      "sepalLength": parseFloat(sepalLength),
      "sepalWidth": parseFloat(sepalWidth),
      "petalLength": parseFloat(petalLength),
      "petalWidth": parseFloat(petalWidth)
    })
    setResult(response.data.prediction);
  }

  return (
    <>
      <h3>Sepal Length</h3>
      <input type="number" step = "any" className = "textbox" name="sepal-length" value = {sepalLength} onChange={sepalLengthChanged} />
      <h3>Sepal Width</h3>
      <input type="number" step = "any" className = "textbox" name="sepal-width" value = {sepalWidth} onChange={sepalWidthChanged} />
      <h3>Petal Length</h3>
      <input type="number" step = "any" className = "textbox"  name="petal-length" value = {petalLength} onChange={petalLengthChanged} />
      <h3>Petal Width</h3>
      <input type="number" step = "any" className = "textbox" name="petal-width" value = {petalWidth} onChange={petalWidthChanged} />
      <button className = "submit-btn" onClick = {make_prediction}>Predict!</button>
      <h3>Prediction will appear here</h3>
      <h3 className = "prediction">{result}</h3>
    </>
  )
}

export default App
