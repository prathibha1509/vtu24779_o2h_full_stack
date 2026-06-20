import { Link } from "react-router-dom";
import "./EmptyState.css";

function EmptyState({ filtered = false }) {
  return (
    <div className="empty-state animate-fade-in">
      <div className="empty-illustration">
        <span className="empty-emoji">{filtered ? "🔍" : "📋"}</span>
        <div className="empty-rings">
          <div className="ring ring-1"></div>
          <div className="ring ring-2"></div>
        </div>
      </div>
      <h3 className="empty-title">
        {filtered ? "No tasks found" : "No tasks yet"}
      </h3>
      <p className="empty-description">
        {filtered
          ? "Try adjusting your filters or search query to find what you're looking for."
          : "You're all caught up! Start by creating your first task to get organized."}
      </p>
      {!filtered && (
        <Link to="/add-task" className="btn btn-primary" id="empty-add-task-btn">
          + Create Your First Task
        </Link>
      )}
    </div>
  );
}

export default EmptyState;
