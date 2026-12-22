
import { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./api/taskApi";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
  });

  // Fetch tasks from MongoDB
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await getTasks();
      setTasks(response.data);
      setError("");
    } catch (err) {
      setError("Unable to load tasks. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add or update task
  
const handleSubmit = async (e) => {
  e.preventDefault();

  setError("");
  setSuccessMessage("");

  if (!formData.title.trim()) {
    setError("Please enter a task title.");
    return;
  }

  try {
    if (editingId) {
      await updateTask(editingId, formData);
      setSuccessMessage("Task updated successfully!");
    } else {
      await createTask({
        ...formData,
        title: formData.title.trim(),
      });
      setSuccessMessage("Task added successfully!");
    }

    setFormData({
      title: "",
      description: "",
      priority: "Medium",
      dueDate: "",
    });

    setEditingId(null);
    await fetchTasks();
  } catch (err) {
    setError(
      err.response?.data?.message || "Unable to save task. Please try again."
    );
  }
};


  // Edit task
  const handleEdit = (task) => {
    setEditingId(task._id);

    setFormData({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      dueDate: task.dueDate
        ? task.dueDate.substring(0, 10)
        : "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete task
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      await deleteTask(id);
      await fetchTasks();
    } catch (err) {
      setError("Unable to delete task.");
    }
  };

  // Change task status
  const handleStatusChange = async (task) => {
    try {
      const newStatus =
        task.status === "Completed" ? "Pending" : "Completed";

      await updateTask(task._id, { status: newStatus });
      await fetchTasks();
    } catch (err) {
      setError("Unable to update task status.");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({
      title: "",
      description: "",
      priority: "Medium",
      dueDate: "",
    });
  };

  // Dashboard statistics
const completedCount = tasks.filter(
  (task) => task.status === "Completed"
).length;

const pendingCount = tasks.filter(
  (task) => task.status === "Pending"
).length;

const highPriorityCount = tasks.filter(
  (task) => task.priority === "High"
).length;

// Search and filter tasks
const filteredTasks = tasks.filter((task) => {
  const matchesSearch =
    `${task.title} ${task.description}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

  const matchesStatus =
    statusFilter === "All" || task.status === statusFilter;

  const matchesPriority =
    priorityFilter === "All" || task.priority === priorityFilter;

  return matchesSearch && matchesStatus && matchesPriority;
});

  return (
    <div className="app">
      <header className="header">
        <h1>Student Task Manager</h1>
        <p>Organize your tasks. Manage your time. Achieve your goals.</p>
      </header>

      <main className="container">
        <section className="dashboard">
  <div className="stat-card">
    <h3>Total Tasks</h3>
    <p>{tasks.length}</p>
  </div>

  <div className="stat-card">
    <h3>Completed</h3>
    <p>{completedCount}</p>
  </div>

  <div className="stat-card">
    <h3>Pending</h3>
    <p>{pendingCount}</p>
  </div>

  <div className="stat-card">
    <h3>High Priority</h3>
    <p>{highPriorityCount}</p>
  </div>
</section>
        <section className="task-form-section">
          <h2>{editingId ? "Edit Task" : "Add New Task"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="title"
              placeholder="Enter task title"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              placeholder="Enter task description"
              value={formData.description}
              onChange={handleChange}
            />

            <div className="form-row">
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
              </select>

              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-buttons">
              <button type="submit">
                {editingId ? "Update Task" : "Add Task"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={cancelEdit}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="tasks-section">
          <h2>My Tasks ({filteredTasks.length})</h2>

<div className="filters">
  <input
    type="text"
    placeholder="Search tasks..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />

  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
  >
    <option value="All">All Status</option>
    <option value="Pending">Pending</option>
    <option value="Completed">Completed</option>
  </select>

  <select
    value={priorityFilter}
    onChange={(e) => setPriorityFilter(e.target.value)}
  >
    <option value="All">All Priorities</option>
    <option value="Low">Low</option>
    <option value="Medium">Medium</option>
    <option value="High">High</option>
  </select>
</div>

          {successMessage && (
  <p className="success">{successMessage}</p>
)}

{error && (
  <p className="error">{error}</p>
)}

          {loading ? (
            <p>Loading tasks...</p>
          ) :tasks.length === 0 ? (
  <p className="empty-message">No tasks yet. Add your first task!</p>
) : filteredTasks.length === 0 ? (
  <p className="empty-message">No matching tasks found.</p>
) : (
            <div className="task-list">
              {filteredTasks.map((task) => (
                <div className="task-card" key={task._id}>
                  <div className="task-info">
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>

                    <div className="task-meta">
                      <span className={`priority ${task.priority.toLowerCase()}`}>
                        {task.priority} Priority
                      </span>

                      <span className={`status ${task.status.toLowerCase()}`}>
                        {task.status}
                      </span>
                    </div>

                    {task.dueDate && (
                      <p className="due-date">
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>

                  <div className="task-actions">
                    <button
                      className="complete-btn"
                      onClick={() => handleStatusChange(task)}
                    >
                      {task.status === "Completed"
                        ? "Mark Pending"
                        : "Complete"}
                    </button>

                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(task)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(task._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
