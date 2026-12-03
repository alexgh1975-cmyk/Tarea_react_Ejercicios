import { StrictMode, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

function Ejercicio6() {
  const [segundosTotales, setSegundosTotales] = useState(0);
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    if (!activo) return;
    const intervalo = setInterval(() => {
      setSegundosTotales((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(intervalo);
  }, [activo]);

  const formatearTiempo = (total) => {
    const hrs = String(Math.floor(total / 3600)).padStart(2, "0");
    const mins = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
    const secs = String(total % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  const reiniciar = () => {
    setActivo(false);
    setSegundosTotales(0);
  };

  return (
    <div className="contenedor">
      <h2>6. Temporizador</h2>
      <div
        style={{
          fontSize: "42px",
          fontFamily: "monospace",
          fontWeight: "bold",
          margin: "20px 0",
        }}
      >
        {formatearTiempo(segundosTotales)}
      </div>
      <button onClick={() => setActivo(true)}>Iniciar</button>
      <button className="secundario" onClick={() => setActivo(false)}>
        Pausar
      </button>
      <button className="peligro" onClick={reiniciar}>
        Reiniciar
      </button>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Ejercicio6 />
  </StrictMode>,
);
