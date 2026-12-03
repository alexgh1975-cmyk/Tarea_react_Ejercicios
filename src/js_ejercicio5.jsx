import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

function Ejercicio5() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState("");
  const [error, setError] = useState("");

  const calcular = (operacion) => {
    setError("");
    setResultado("");

    if (num1.trim() === "" || num2.trim() === "") {
      setError("Por favor, rellena ambos campos numéricos.");
      return;
    }

    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      setError("Introduce valores numéricos válidos.");
      return;
    }

    if (operacion === "dividir" && b === 0) {
      setError("Error: No se puede dividir entre cero.");
      return;
    }

    let res = 0;
    if (operacion === "sumar") res = a + b;
    if (operacion === "restar") res = a - b;
    if (operacion === "multiplicar") res = a * b;
    if (operacion === "dividir") res = a / b;

    setResultado(`Resultado: ${res}`);
  };

  return (
    <div className="contenedor">
      <h2>5. Calculadora Sencilla</h2>
      <input
        type="number"
        placeholder="Primer número"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      <input
        type="number"
        placeholder="Segundo número"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <div>
        <button onClick={() => calcular("sumar")}>Sumar</button>
        <button onClick={() => calcular("restar")}>Restar</button>
        <button onClick={() => calcular("multiplicar")}>Multiplicar</button>
        <button onClick={() => calcular("dividir")}>Dividir</button>
      </div>

      {error && <p className="error">{error}</p>}
      {resultado && <p className="resultado">{resultado}</p>}
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Ejercicio5 />
  </StrictMode>,
);
