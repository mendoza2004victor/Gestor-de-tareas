import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  // Estado local para tarea editable
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  // Cargar tarea al montar el componente
  useEffect(() => {
    let currentTask = location.state?.task;

    if (!currentTask) {
      // Si no viene por estado, buscar en localStorage
      const savedColumns = localStorage.getItem("kanbanColumns");
      if (savedColumns) {
        const columns = JSON.parse(savedColumns);
        for (let col of columns) {
          const foundTask = col.tasks.find((t) => t.id === id);
          if (foundTask) {
            currentTask = foundTask;
            break;
          }
        }
      }
    }

    if (currentTask) {
      setTask(currentTask);
    }
    setLoading(false);
  }, [id, location.state]);

  if (loading) return <div>Cargando...</div>;

  if (!task) {
    return (
      <div style={{ padding: "20px" }}>
        <h1>Tarea no encontrada</h1>
        <button onClick={() => navigate("/")}>Volver</button>
      </div>
    );
  }

  // Manejar cambio en inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Guardar cambios en localStorage
  const handleSave = () => {
    const savedColumns = localStorage.getItem("kanbanColumns");
    if (!savedColumns) return;

    const columns = JSON.parse(savedColumns);

    // Actualizar la tarea dentro de las columnas
    const newColumns = columns.map((col) => {
      const taskIndex = col.tasks.findIndex((t) => t.id === id);
      if (taskIndex !== -1) {
        // Copiar tareas para no mutar directamente
        const updatedTasks = [...col.tasks];
        updatedTasks[taskIndex] = { ...task };
        return { ...col, tasks: updatedTasks };
      }
      return col;
    });

    // Guardar en localStorage
    localStorage.setItem("kanbanColumns", JSON.stringify(newColumns));

    alert("Tarea guardada correctamente");
  };

  return (
    <div style={{ padding: "20px", maxWidth: 600 }}>
      <h2>Editar Tarea</h2>

      <label style={{ display: "block", marginTop: 10 }}>
        Título:
        <input
          type="text"
          name="title"
          value={task.title}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginTop: "4px" }}
        />
      </label>

      <label style={{ display: "block", marginTop: 10 }}>
        Descripción:
        <textarea
          name="description"
          value={task.description}
          onChange={handleChange}
          rows={5}
          style={{ width: "100%", padding: "8px", marginTop: "4px" }}
        />
      </label>

      <div style={{ marginTop: 20 }}>
        <button onClick={handleSave} style={{ marginRight: 10 }}>
          Guardar
        </button>
        <button onClick={() => navigate("/")}>Volver</button>
      </div>
    </div>
  );
}

export default ProjectDetail;
