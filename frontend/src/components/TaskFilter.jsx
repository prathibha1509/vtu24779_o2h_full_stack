import "./TaskFilter.css";

const FILTERS = ["All", "Pending", "In Progress", "Completed"];

function TaskFilter({ activeFilter, onFilterChange }) {
  return (
    <div className="task-filter" role="tablist" aria-label="Filter tasks by status">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          role="tab"
          aria-selected={activeFilter === filter}
          className={`filter-tab ${activeFilter === filter ? "active" : ""}`}
          onClick={() => onFilterChange(filter)}
          id={`filter-${filter.toLowerCase().replace(" ", "-")}`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

export default TaskFilter;
