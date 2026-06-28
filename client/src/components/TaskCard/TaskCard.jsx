import { Link } from "react-router-dom";
import Badge from "../Badge/Badge";
import "./TaskCard.css";

const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};

const TaskCard = ({ task, onEdit, onDelete, onToggle }) => {
  return (
    <article className="task-card">
      <div className="task-main">
        <input
          type="checkbox"
          checked={task.status === "Completed"}
          onChange={() => onToggle(task)}
        />
        <div>
          <Link to={`/tasks/${task._id}`} className="task-title">
            {task.title}
          </Link>
          <p>{task.description}</p>
        </div>
      </div>
      <div className="task-meta">
        <Badge type={task.priority}>{task.priority}</Badge>
        <Badge type={task.status}>{task.status}</Badge>
        <span>{task.category}</span>
        <span>Due {formatDate(task.dueDate)}</span>
        <span>Created {formatDate(task.createdAt)}</span>
      </div>
      <div className="task-actions">
        <button type="button" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button type="button" onClick={() => onDelete(task)}>
          Delete
        </button>
      </div>
    </article>
  );
};

export default TaskCard;
