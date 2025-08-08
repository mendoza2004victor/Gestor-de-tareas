// Lista de proyectos 
import { Link } from "react-router-dom"

const ProjectList = ({ projects }) => {
  return (
    <ul className="space-y-2">
      {projects.map((project) => (
        <li key={project.id}>
          <Link
            to={`/project/${project.id}`}
            className="text-blue-600 hover:underline"
          >
            {project.name}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default ProjectList
