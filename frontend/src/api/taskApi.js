import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/tasks",
});

// Get all tasks
export const getTasks = () => API.get("/");

// Create a new task
export const createTask = (task) => API.post("/", task);

// Update a task
export const updateTask = (id, task) =>
  API.put(`/${id}`, task);

// Delete a task
export const deleteTask = (id) =>
  API.delete(`/${id}`);