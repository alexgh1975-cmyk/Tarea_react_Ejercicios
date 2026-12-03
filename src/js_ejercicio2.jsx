import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

function Ejercicio2() {
  const [clics, setClics] = useState(0);

  return (
    <div className="contenedor">
      <h2>2. Contador de Clics</h2>
      <button onClick={() => setClics(clics + 1)}>Contar clics</button>
      <p className="resultado">Clics: {clics}</p>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Ejercicio2 />
  </StrictMode>,
);
