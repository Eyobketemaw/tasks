import { useState } from "react";

function App() {

  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  function add() {
    setResult(Number(num1) + Number(num2));
  }

  function subtract() {
    setResult(Number(num1) - Number(num2));
  }

  function multiply() {
    setResult(Number(num1) * Number(num2));
  }

  function divide() {
    if (num2 === "0") {
      setResult("Cannot divide by zero");
    } else {
      setResult(Number(num1) / Number(num2));
    }
  }

  function reset() {
    setNum1("");
    setNum2("");
    setResult("");
  }

  return (
    <div style={{
      margin: "40px auto",
      width: "300px",
      padding: "20px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      textAlign: "center",
      backgroundColor: "#f9f9f9"
    }}>
      <h2>Mini Calculator</h2>

      <div>
        <input
          type="number"
          placeholder="Enter first number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          style={{
            width: "90%",
            padding: "8px",
            margin: "5px"
          }}
        />

        <input
          type="number"
          placeholder="Enter second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          style={{
            width: "90%",
            padding: "8px",
            margin: "5px"
          }}
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <button onClick={add} style={{ margin: "5px" }}>+</button>
        <button onClick={subtract} style={{ margin: "5px" }}>-</button>
        <button onClick={multiply} style={{ margin: "5px" }}>*</button>
        <button onClick={divide} style={{ margin: "5px" }}>/</button>
      </div>

      <button 
        onClick={reset} 
        style={{ 
          marginTop: "10px", 
          padding: "5px 10px" 
        }}
      >
        Reset
      </button>

      <p style={{
        marginTop: "15px",
        fontSize: "18px",
        fontWeight: "bold"
      }}>
        Result: {result}
      </p>
    </div>
  );
}

export default App;
