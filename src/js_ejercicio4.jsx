import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

const ANIMALES = [
  "Perro",
  "Gato",
  "Pez",
  "Tortuga",
  "Canario",
  "Conejo",
  "Hámster",
  "Caballo",
];

function Ejercicio4() {
  const [busqueda, setBusqueda] = useState("");

  const filtrados = ANIMALES.filter((item) =>
    item.toLowerCase().includes(busqueda.toLowerCase()),
  );

  return (
    <div className="contenedor">
      <h2>4. Filtro de Búsqueda en Tiempo Real</h2>
      <input
        type="text"
        placeholder="Buscar en la lista (ej. Ga)..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
      <ul style={{ paddingLeft: "20px", marginTop: "12px" }}>
        {filtrados.length > 0 ? (
          filtrados.map((item) => (
            <li key={item} style={{ marginBottom: "6px" }}>
              {item}
            </li>
          ))
        ) : (
          <li style={{ color: "#64748b" }}>Sin coincidencias</li>
        )}
      </ul>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Ejercicio4 />
  </StrictMode>,
);
