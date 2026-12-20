import { FaCalendarAlt, FaEdit, FaTrash } from "react-icons/fa";

function TaskCard({ task, onEdit, onDelete }) {
return (
<div className="task-card">
<div className="task-info">
<h3>{task.title}</h3>
<p>{task.description}</p>
</div>

  <div className="task-details">
    <span className={`status ${task.status.toLowerCase().replace(" ", "-")}`}>
      {task.status}
    </span>

    <span className={`priority ${task.priority.toLowerCase()}`}>
      {task.priority}
    </span>

    <span className="due-date">
      <FaCalendarAlt /> {task.dueDate || "No due date"}
    </span>
  </div>

  <div className="task-actions">
    <button onClick={() => onEdit(task)}>
      <FaEdit />
    </button>

    <button onClick={() => onDelete(task._id)}>
      <FaTrash />
    </button>
  </div>
</div>

);
}

export default TaskCard;