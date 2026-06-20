import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createTask } from "../services/taskService";
import "./AddTaskPage.css";

function AddTaskPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Pending",
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) {
      errs.title = "Task title is required";
    } else if (formData.title.trim().length > 100) {
      errs.title = "Title cannot exceed 100 characters";
    }
    if (!formData.description.trim()) {
      errs.description = "Description is required";
    } else if (formData.description.trim().length < 20) {
      errs.description = `Description must be at least 20 characters (${formData.description.trim().length}/20)`;
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    setApiError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    try {
      await createTask(formData);
      setSuccess(true);
      setTimeout(() => {
        navigate("/");
      }, 1200);
    } catch (err) {
      setApiError(err.response?.data?.message || "Failed to create task. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const descriptionLength = formData.description.trim().length;
  const descriptionValid = descriptionLength >= 20;

  return (
    <main className="page-layout">
      <div className="container">
        <div className="add-task-wrapper">
          <div className="add-task-header">
            <Link to="/" className="back-link" id="back-to-dashboard-link">
              ← Back to Dashboard
            </Link>
            <h1 className="add-task-title">Create New Task</h1>
            <p className="add-task-subtitle">
              Fill in the details below to add a new task to your project
            </p>
          </div>

          <div className="add-task-card card">
            {success && (
              <div className="alert alert-success animate-fade-in" role="status">
                ✓ Task created successfully! Redirecting...
              </div>
            )}

            {apiError && (
              <div className="alert alert-error" role="alert">
                {apiError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate id="add-task-form">
              <div className="form-group">
                <label className="form-label" htmlFor="task-title">
                  Task Title <span className="required-star">*</span>
                </label>
                <input
                  type="text"
                  id="task-title"
                  name="title"
                  className={`form-input ${errors.title ? "input-error" : ""}`}
                  placeholder="e.g. Build the Login Page"
                  value={formData.title}
                  onChange={handleChange}
                  maxLength={100}
                />
                <div className="field-meta">
                  {errors.title ? (
                    <span className="form-error">{errors.title}</span>
                  ) : (
                    <span className="form-hint">Give your task a clear, descriptive name</span>
                  )}
                  <span className="char-count">{formData.title.length}/100</span>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="task-description">
                  Description <span className="required-star">*</span>
                </label>
                <textarea
                  id="task-description"
                  name="description"
                  className={`form-input form-textarea ${errors.description ? "input-error" : ""}`}
                  placeholder="Describe the task in detail (at least 20 characters)"
                  value={formData.description}
                  onChange={handleChange}
                  rows={5}
                />
                <div className="field-meta">
                  {errors.description ? (
                    <span className="form-error">{errors.description}</span>
                  ) : (
                    <span className="form-hint">Minimum 20 characters required</span>
                  )}
                  <span className={`char-count ${!descriptionValid && descriptionLength > 0 ? "char-count-warn" : ""} ${descriptionValid ? "char-count-ok" : ""}`}>
                    {descriptionLength}/20+
                  </span>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="task-status">
                  Initial Status
                </label>
                <select
                  id="task-status"
                  name="status"
                  className="form-input"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Pending">⏳ Pending</option>
                  <option value="In Progress">🔄 In Progress</option>
                </select>
              </div>

              <div className="add-task-actions">
                <Link to="/" className="btn btn-ghost" id="cancel-btn">
                  Cancel
                </Link>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading || success}
                  id="create-task-submit-btn"
                >
                  {loading ? "Creating..." : success ? "✓ Created!" : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}

export default AddTaskPage;
