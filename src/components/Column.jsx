import Taskcard from "./Taskcard";

function Column({ title, tasks }) {
  return (
    <div className="column">
      <h2>{title}</h2>
      {tasks.map(task => (
        <Taskcard
          key={task.id}
          id={task.id}
          title={task.title}
          description={task.description}
        />
      ))}
    </div>
  );
}

export default Column;
