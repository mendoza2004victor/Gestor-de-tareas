import { useState, useEffect } from "react";
import {
  DndContext,
  closestCorners,
  useSensor,
  useSensors,
  PointerSensor,
} from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import SortableTask from "../components/SortableTask";
import "../App.css";
import { Link } from "react-router-dom";

function Home() {
  const initialColumns = [
    {
      id: 1,
      title: "Por hacer",
      tasks: [
        { id: "1", title: "Diseñar mockups", description: "Pantalla principal" },
        { id: "2", title: "Configurar proyecto", description: "Crear estructura base" },
      ],
    },
    {
      id: 2,
      title: "En progreso",
      tasks: [{ id: "3", title: "Desarrollar login", description: "Con autenticación" }],
    },
    {
      id: 3,
      title: "Completado",
      tasks: [{ id: "4", title: "Instalar dependencias", description: "npm install" }],
    },
  ];

  const [columns, setColumns] = useState(() => {
    const saved = localStorage.getItem("kanbanColumns");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error leyendo localStorage", e);
      }
    }
    return initialColumns;
  });

  useEffect(() => {
    localStorage.setItem("kanbanColumns", JSON.stringify(columns));
  }, [columns]);

  const [newTaskText, setNewTaskText] = useState({});
  const [newColumnTitle, setNewColumnTitle] = useState("");
  const sensors = useSensors(useSensor(PointerSensor));

  const handleAddTask = (columnId) => {
    if (!newTaskText[columnId]?.trim()) return;

    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              tasks: [
                ...col.tasks,
                {
                  id: Date.now().toString(),
                  title: newTaskText[columnId],
                  description: "Nueva tarea",
                },
              ],
            }
          : col
      )
    );

    setNewTaskText({ ...newTaskText, [columnId]: "" });
  };

  const handleDeleteColumn = (columnId) => {
    const confirmDelete = window.confirm(
      "¿Estás seguro de eliminar esta columna y todas sus tareas?"
    );
    if (!confirmDelete) return;

    setColumns((prev) => prev.filter((col) => col.id !== columnId));
  };

  const handleAddColumn = () => {
    const title = newColumnTitle.trim();
    if (!title) return alert("El título de la columna no puede estar vacío.");

    const newId = columns.length > 0 ? Math.max(...columns.map((c) => c.id)) + 1 : 1;

    const newColumn = {
      id: newId,
      title,
      tasks: [],
    };

    setColumns((prev) => [...prev, newColumn]);
    setNewColumnTitle("");
  };

  const findColumnId = (taskId) => {
    for (let column of columns) {
      if (column.tasks.some((task) => task.id === taskId)) {
        return column.id;
      }
    }
    return null;
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const sourceColumnId = findColumnId(active.id);
    const targetColumnId = findColumnId(over.id);

    if (sourceColumnId === null || targetColumnId === null) return;

    if (sourceColumnId !== targetColumnId) {
      const sourceColumn = columns.find((col) => col.id === sourceColumnId);
      const targetColumn = columns.find((col) => col.id === targetColumnId);

      const taskToMove = sourceColumn.tasks.find((t) => t.id === active.id);

      setColumns((prev) =>
        prev.map((col) => {
          if (col.id === sourceColumnId) {
            return { ...col, tasks: col.tasks.filter((t) => t.id !== active.id) };
          }
          if (col.id === targetColumnId) {
            return { ...col, tasks: [...col.tasks, taskToMove] };
          }
          return col;
        })
      );
    }
  };

  return (
    <>
      <h1 style={{ textAlign: "center", margin: "20px 0", color: "black" }}>
        Gestor de tareas
      </h1>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragEnd={handleDragEnd}
      >
        <div className="kanban-board">
          {columns.map((column) => (
            <div key={column.id} className="kanban-column">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2>{column.title}</h2>
                <button
                  onClick={() => handleDeleteColumn(column.id)}
                  style={{
                    backgroundColor: "#ff4d4f",
                    color: "white",
                    border: "none",
                    borderRadius: 4,
                    cursor: "pointer",
                  }}
                  title="Eliminar columna"
                >
                  Eliminar
                </button>
              </div>

              <SortableContext
                items={column.tasks.map((task) => task.id)}
                strategy={verticalListSortingStrategy}
              >
                {column.tasks.map((task) => (
                  <Link
                    key={task.id}
                    to={`/project/${task.id}`}
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <SortableTask id={task.id} task={task} />
                  </Link>
                ))}
              </SortableContext>

              <div className="add-task-form">
                <input
                  type="text"
                  placeholder="Nueva tarea..."
                  value={newTaskText[column.id] || ""}
                  onChange={(e) =>
                    setNewTaskText({ ...newTaskText, [column.id]: e.target.value })
                  }
                />
                <button onClick={() => handleAddTask(column.id)}>Agregar</button>
              </div>
            </div>
          ))}
        </div>
      </DndContext>

      <div
        style={{
          marginTop: 20,
          padding: "10px",
          borderTop: "1px solid #ccc",
          textAlign: "center",
        }}
      >
        <h3 style={{ color: "black" }}>Agregar nueva columna</h3>
        <input
          type="text"
          placeholder="Título de la nueva columna"
          value={newColumnTitle}
          onChange={(e) => setNewColumnTitle(e.target.value)}
          style={{ padding: "8px", width: "300px", marginRight: "10px" }}
        />
        <button onClick={handleAddColumn}>Agregar columna</button>
      </div>
    </>
  );
}

export default Home;
