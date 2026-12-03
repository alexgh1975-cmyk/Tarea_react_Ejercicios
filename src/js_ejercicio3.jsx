import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

function Ejercicio3() {
  const [texto, setTexto] = useState("");
  const [items, setItems] = useState([]);

  const agregarItem = () => {
    if (texto.trim() === "") return;
    setItems([...items, { id: Date.now(), valor: texto.trim() }]);
    setTexto("");
  };

  const eliminarItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="contenedor">
      <h2>3. Lista Dinámica</h2>
      <input
        type="text"
        placeholder="Escribe un elemento..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && agregarItem()}
      />
      <button onClick={agregarItem}>Agregar</button>

      <ul style={{ marginTop: "16px", listStyle: "none" }}>
        {items.map((item) => (
          <li
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "8px 0",
              borderBottom: "1px solid #e2e8f0",
            }}
          >
            <span>{item.valor}</span>
            <button
              className="peligro"
              style={{ margin: 0, padding: "6px 10px" }}
              onClick={() => eliminarItem(item.id)}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Ejercicio3 />
  </StrictMode>,
);
