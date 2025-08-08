import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function KanbanBoard() {
  const navigate = useNavigate();

  // Estado con columnas cargadas desde localStorage o vacío
  const [columns, setColumns] = useState(() => {
    const saved = localStorage.getItem("kanbanColumns");
    return saved ? JSON.parse(saved) : [];
  });

  // Guardar columnas en localStorage cada vez que cambien
  useEffect(() => {
    localStorage.setItem("kanbanColumns", JSON.stringify(columns));
  }, [columns]);

  // Aplanar tareas para mostrar lista simple
  const allTasks = columns.flatMap((col) =>
    col.tasks.map((task) => ({ ...task, columnId: col.id }))
  );

  // Agregar tarea nueva a la primera columna (o crea si no existe)
  const addTask = (newTask) => {
    setColumns((prevCols) => {
      let newCols = [...prevCols];
      if (newCols.length === 0) {
        // Crear columna inicial si no hay
        newCols = [
          { id: 1, title: "Por hacer", tasks: [newTask] },
          ...newCols,
        ];
      } else {
        // Agregar tarea a la primera columna
        newCols[0] = {
          ...newCols[0],
          tasks: [...newCols[0].tasks, newTask],
        };
      }
      return newCols;
    });
  };

  const handleTaskClick = (id) => {
    const task = allTasks.find((t) => t.id === id);
    navigate(`/project/${id}`, { state: { task } });
  };

  return (
    <div>
      {allTasks.map((task) => (
        <div
          key={task.id}
          onClick={() => handleTaskClick(task.id)}
          style={{ cursor: "pointer" }}
        >
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <small>Columna ID: {task.columnId}</small>
        </div>
      ))}

      <button
        onClick={() =>
          addTask({
            id: Date.now().toString(),
            title: "Nueva tarea",
            description: "Descripción de tarea nueva",
          })
        }
      >
        Agregar tarea de prueba
      </button>
    </div>
  );
}

export default KanbanBoard;
