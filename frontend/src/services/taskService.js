import api from "./api";

export const getTasks = (params) => api.get("/tasks", { params });

export const createTask = (taskData) => api.post("/tasks", taskData);

export const updateTask = (id, updates) => api.put(`/tasks/${id}`, updates);

export const deleteTask = (id) => api.delete(`/tasks/${id}`);
