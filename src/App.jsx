import { useState } from "react";
import "./App.css";


function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  const handleAdd = () => {
    setResult(Number(num1) + Number(num2));
  };

  const handleSubtract = () => {
    setResult(Number(num1) - Number(num2));
  };

  const handleMultiply = () => {
    setResult(Number(num1) * Number(num2));
  };

  const handleDivide = () => {
    if (Number(num2) === 0) {
      setResult("Error: The number cannot be divisible by 0");
    } else {
      setResult(Number(num1) / Number(num2));
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>The Simple Calculator App</h1>

      <input
        type="number"
        placeholder="Enter the first number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      <br />
      <br />

      <input
        type="number"
        placeholder="Enter the second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />
      <br />
      <br />

      <button onClick={handleAdd}>Add</button>
      <button onClick={handleSubtract}>Subtract</button>
      <button onClick={handleMultiply}>Multiply</button>
      <button onClick={handleDivide}>Divide</button>

      {result !== null && <h2>Result: {result}</h2>}
    </div>
  );
}

export default App;
