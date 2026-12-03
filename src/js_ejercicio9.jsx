import { StrictMode, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

const STORAGE_KEY = "tareas_react_ej9";

function Ejercicio9() {
  const [tareas, setTareas] = useState(() => {
    const guardadas = localStorage.getItem(STORAGE_KEY);
    return guardadas ? JSON.parse(guardadas) : [];
  });
  const [nuevaTarea, setNuevaTarea] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
  }, [tareas]);

  const agregarTarea = () => {
    if (nuevaTarea.trim() === "") return;
    setTareas([
      ...tareas,
      { id: Date.now(), texto: nuevaTarea.trim(), completada: false },
    ]);
    setNuevaTarea("");
  };

  const toggleTarea = (id) => {
    setTareas(
      tareas.map((t) =>
        t.id === id ? { ...t, completada: !t.completada } : t,
      ),
    );
  };

  const limpiarCompletadas = () => {
    setTareas(tareas.filter((t) => !t.completada));
  };

  return (
    <div className="contenedor">
      <h2>9. Lista de Tareas con LocalStorage</h2>
      <input
        type="text"
        placeholder="Nueva tarea..."
        value={nuevaTarea}
        onChange={(e) => setNuevaTarea(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && agregarTarea()}
      />
      <button onClick={agregarTarea}>Agregar tarea</button>
      <button className="peligro" onClick={limpiarCompletadas}>
        Limpiar completadas
      </button>

      <ul style={{ marginTop: "16px", listStyle: "none" }}>
        {tareas.map((tarea) => (
          <li
            key={tarea.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 0",
              borderBottom: "1px solid #e2e8f0",
            }}
          >
            <input
              type="checkbox"
              checked={tarea.completada}
              onChange={() => toggleTarea(tarea.id)}
              style={{ width: "18px", height: "18px", cursor: "pointer" }}
            />
            <span
              style={{
                textDecoration: tarea.completada ? "line-through" : "none",
                color: tarea.completada ? "#94a3b8" : "inherit",
              }}
            >
              {tarea.texto}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Ejercicio9 />
  </StrictMode>,
);
