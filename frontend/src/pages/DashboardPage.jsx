import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { getTasks, updateTask, deleteTask } from "../services/taskService";
import StatsCards from "../components/StatsCards";
import TaskCard from "../components/TaskCard";
import TaskFilter from "../components/TaskFilter";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";
import "./DashboardPage.css";

function DashboardPage() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sortOrder, setSortOrder] = useState("desc");

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = {
        page,
        limit: 9,
        sortBy: "createdAt",
        order: sortOrder,
      };
      if (filter !== "All") params.status = filter;
      if (search) params.search = search;

      const { data } = await getTasks(params);
      setTasks(data.tasks);
      setStats(data.stats);
      setTotalPages(data.pages);
    } catch {
      setError("Failed to load tasks. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [filter, search, page, sortOrder]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    setPage(1);
  }, [filter, search, sortOrder]);

  const handleComplete = async (id) => {
    try {
      await updateTask(id, { status: "Completed" });
      fetchTasks();
    } catch {
      setError("Failed to update task.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await deleteTask(id);
      fetchTasks();
    } catch {
      setError("Failed to delete task.");
    }
  };

  const isFiltered = filter !== "All" || search !== "";

  return (
    <main className="page-layout">
      <div className="container">
        <header className="dashboard-header">
          <div className="dashboard-title-section">
            <h1 className="dashboard-title">Dashboard</h1>
            <p className="dashboard-subtitle">
              Manage and track all your project tasks
            </p>
          </div>
          <Link to="/add-task" className="btn btn-primary" id="add-task-nav-btn">
            + New Task
          </Link>
        </header>

        <StatsCards stats={stats} />

        <div className="dashboard-controls">
          <TaskFilter activeFilter={filter} onFilterChange={setFilter} />
          <div className="controls-right">
            <SearchBar value={search} onChange={setSearch} />
            <select
              className="sort-select"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              id="sort-select"
              aria-label="Sort tasks"
            >
              <option value="desc">Newest First</option>
              <option value="asc">Oldest First</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        {loading ? (
          <LoadingSpinner message="Fetching your tasks..." />
        ) : tasks.length === 0 ? (
          <EmptyState filtered={isFiltered} />
        ) : (
          <>
            <div className="tasks-grid">
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onComplete={handleComplete}
                  onDelete={handleDelete}
                />
              ))}
            </div>
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}
      </div>
    </main>
  );
}

export default DashboardPage;
