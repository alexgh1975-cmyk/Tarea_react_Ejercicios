import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

function Ejercicio8() {
  const [texto, setTexto] = useState("");

  // Caracteres sin incluir espacios ni saltos de línea
  const numCaracteres = texto.replace(/[\s\n\r]/g, "").length;

  // Palabras separadas por espacios
  const numPalabras =
    texto.trim() === "" ? 0 : texto.trim().split(/\s+/).length;

  return (
    <div className="contenedor">
      <h2>8. Contador de Palabras y Caracteres</h2>
      <textarea
        rows="5"
        placeholder="Escribe aquí tu párrafo..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <div className="resultado">
        <p>Palabras: {numPalabras}</p>
        <p>Caracteres (sin espacios ni saltos de línea): {numCaracteres}</p>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Ejercicio8 />
  </StrictMode>,
);
