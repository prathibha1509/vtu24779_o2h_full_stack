import "./TaskCard.css";

const STATUS_CONFIG = {
  Pending: { label: "Pending", className: "badge-pending", icon: "⏳" },
  "In Progress": { label: "In Progress", className: "badge-inprogress", icon: "🔄" },
  Completed: { label: "Completed", className: "badge-completed", icon: "✅" },
};

function TaskCard({ task, onComplete, onDelete }) {
  const statusInfo = STATUS_CONFIG[task.status] || STATUS_CONFIG["Pending"];

  const formattedDate = new Date(task.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="task-card card animate-fade-in" data-status={task.status}>
      <div className="task-card-header">
        <span className={`badge ${statusInfo.className}`}>
          {statusInfo.icon} {statusInfo.label}
        </span>
        <span className="task-date">{formattedDate}</span>
      </div>

      <div className="task-card-body">
        <h3 className="task-title">{task.title}</h3>
        <p className="task-description">{task.description}</p>
      </div>

      <div className="task-card-footer">
        {task.status !== "Completed" && (
          <button
            className="btn btn-success btn-sm"
            onClick={() => onComplete(task._id)}
            id={`complete-btn-${task._id}`}
            aria-label={`Mark ${task.title} as completed`}
          >
            ✓ Complete
          </button>
        )}
        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(task._id)}
          id={`delete-btn-${task._id}`}
          aria-label={`Delete ${task.title}`}
        >
          🗑 Delete
        </button>
      </div>
    </article>
  );
}

export default TaskCard;
