import { useState, useEffect } from "react";
import Sidebar from "../components/sidebar";
import Navbar from "../components/navbar";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import API from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tasks from MongoDB
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await API.get("/tasks");
      setTasks(response.data.tasks);
      setError("");
    } catch (err) {
      setError("Unable to load tasks. Please check the backend.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Create or update task
  const handleSubmit = async (taskData) => {
  try {
    if (editingTask) {
      await API.put(`/tasks/${editingTask._id}`, taskData);
      setEditingTask(null);
    } else {
      await API.post("/tasks", taskData);
    }

    await fetchTasks();
    return true;

  } catch (error) {
    console.error("Error saving task:", error);
    alert("Unable to save task. Please try again.");
    return false;
  }
};

  // Delete task
  const handleDelete = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      await fetchTasks();
    } catch (err) {
      console.error(err);
      alert("Unable to delete task.");
    }
  };

  // Search and filter tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <section className="dashboard">
          <h1>Task Dashboard</h1>
          <p>Manage your daily tasks efficiently.</p>

          <div className="stats">
            <div className="stat-card">
              <h3>Total Tasks</h3>
              <h2>{tasks.length}</h2>
            </div>

            <div className="stat-card">
              <h3>Pending</h3>
              <h2>{tasks.filter(t => t.status === "Pending").length}</h2>
            </div>

            <div className="stat-card">
              <h3>In Progress</h3>
              <h2>{tasks.filter(t => t.status === "In Progress").length}</h2>
            </div>

            <div className="stat-card">
              <h3>Completed</h3>
              <h2>{tasks.filter(t => t.status === "Completed").length}</h2>
            </div>
          </div>

          <TaskForm
  key={editingTask?._id || "new"}
  onSubmit={handleSubmit}
  editingTask={editingTask}
  onCancel={() => setEditingTask(null)}
/>

          <div className="task-section">
            <h2>My Tasks</h2>

            <div className="task-filters">
              <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option>All</option>
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </div>

            {loading ? (
              <p>Loading tasks...</p>
            ) : error ? (
              <p>{error}</p>
            ) : filteredTasks.length === 0 ? (
              <p>No tasks found. Create your first task!</p>
            ) : (
              filteredTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={setEditingTask}
                  onDelete={handleDelete}
                />
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;