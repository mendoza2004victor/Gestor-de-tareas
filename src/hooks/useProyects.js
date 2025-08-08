import { useState } from "react";

export default function useProyects() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Configurar proyecto",
      description: "Crear estructura base",
      status: "Por hacer"
    },
    {
      id: 2,
      title: "Desarrollar login",
      description: "Con autenticación",
      status: "En progreso"
    },
    {
      id: 3,
      title: "Instalar dependencias",
      description: "npm install",
      status: "Completado"
    }
  ]);

  return { projects, setProjects };
}
