// //1. Cambiador de Color de Fondo
// Objetivo del ejercicio: Practicar eventos en JavaScript y manipulación de estilos del DOM.
//
//Ejercicio: Crea una página web con un botón que diga "Cambiar color". Cada vez que el usuario
//  haga clic en el botón, el color de fondo de la página debe cambiar a un color
// aleatorio.
import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

function Ejercicio1() {
  const [color, setColor] = useState("#f4f6f8");

  const cambiarColor = () => {
    const hex = "0123456789ABCDEF";
    let nuevo = "#";
    for (let i = 0; i < 6; i++) {
      nuevo += hex[Math.floor(Math.random() * 16)];
    }
    setColor(nuevo);
  };

  return (
    <div
      style={{
        backgroundColor: color,
        minHeight: "100vh",
        padding: "20px",
        transition: "background-color 0.3s",
      }}
    >
      <div className="contenedor">
        <h2>1. Cambiador de Color de Fondo</h2>
        <button onClick={cambiarColor}>Cambiar color</button>
        <p className="resultado">Color actual: {color}</p>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Ejercicio1 />
  </StrictMode>,
);
