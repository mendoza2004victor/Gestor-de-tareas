import { Link } from "react-router-dom";

function Taskcard({ id, title, description }) {
  return (
    <Link to={`/project/${id}`} className="task-link">
      <div className="task-card">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </Link>
  );
}

export default Taskcard;
