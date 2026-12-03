import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

function Ejercicio7() {
  const [longitud, setLongitud] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const generarPassword = () => {
    setError("");
    setPassword("");
    const len = parseInt(longitud, 10);

    if (isNaN(len) || len < 4) {
      setError("La longitud debe ser mayor o igual a 4.");
      return;
    }

    const caracteres =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";
    let generada = "";
    for (let i = 0; i < len; i++) {
      generada += caracteres.charAt(
        Math.floor(Math.random() * caracteres.length),
      );
    }
    setPassword(generada);
  };

  return (
    <div className="contenedor">
      <h2>7. Generador de Contraseñas Aleatorias</h2>
      <input
        type="number"
        placeholder="Longitud de la contraseña (mínimo 4)"
        value={longitud}
        onChange={(e) => setLongitud(e.target.value)}
      />
      <button onClick={generarPassword}>Generar contraseña</button>

      {error && <p className="error">{error}</p>}
      {password && (
        <p
          className="resultado"
          style={{ fontFamily: "monospace", wordBreak: "break-all" }}
        >
          {password}
        </p>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Ejercicio7 />
  </StrictMode>,
);
