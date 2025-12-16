import { useEffect, useState, useContext } from "react";
import api from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

interface Task {
  id: number;
  title: string;
  description?: string;
  status: string;
  dueDate?: string;
}

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [search, setSearch] = useState("");

  // Delete modal state
  const [showConfirm, setShowConfirm] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  if (!auth) return null;

  const loadTasks = async () => {
    const res = await api.get<Task[]>("/tasks");
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!title.trim()) return;
    await api.post("/tasks", { title, description, dueDate });
    setTitle("");
    setDescription("");
    setDueDate("");
    loadTasks();
  };

  const updateStatus = async (task: Task, status: string) => {
    await api.put(`/tasks/${task.id}`, { ...task, status });
    loadTasks();
  };

  const confirmDelete = (task: Task) => {
    setTaskToDelete(task);
    setShowConfirm(true);
  };

  const deleteTask = async () => {
    if (!taskToDelete) return;
    await api.delete(`/tasks/${taskToDelete.id}`);
    setShowConfirm(false);
    setTaskToDelete(null);
    loadTasks();
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const filtered = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">My Tasks</h1>
          <button
            onClick={() => {
              auth.logout();
              navigate("/");
            }}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        {/* CREATE TASK */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">Create New Task</h2>

          <input
            className="border rounded px-3 py-2 w-full mb-3"
            placeholder="Task title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="border rounded px-3 py-2 w-full mb-3"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="date"
            className="border rounded px-3 py-2 w-48 mb-6"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <div className="flex justify-end">
            <button
              onClick={addTask}
              className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition"
            >
              Add Task
            </button>
          </div>
        </div>

        {/* SEARCH */}
        <input
          className="border rounded px-3 py-2 w-full mb-6"
          placeholder="Search tasks..."
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* TASK LIST */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((task) => (
            <div
              key={task.id}
              className="bg-white rounded-lg shadow p-5 hover:shadow-lg transition"
            >
              <h3 className="text-lg font-semibold text-gray-800">
                {task.title}
              </h3>

              {task.description && (
                <p className="text-sm text-gray-600 mt-1">{task.description}</p>
              )}

              {task.dueDate && (
                <p className="text-xs text-gray-500 mt-2">
                  Due: {task.dueDate}
                </p>
              )}

              {/* STATUS */}
              <select
                className={`mt-3 border rounded px-2 py-1 w-full text-sm ${
                  task.status === "Completed"
                    ? "bg-green-100 text-green-700"
                    : task.status === "In Progress"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-gray-100 text-gray-700"
                }`}
                value={task.status}
                onChange={(e) => updateStatus(task, e.target.value)}
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>

              {/* ACTIONS */}
              <button
                onClick={() => confirmDelete(task)}
                className="text-red-500 text-sm mt-4 hover:underline"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* DELETE CONFIRMATION MODAL */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-semibold mb-3">Confirm Delete</h3>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete
              <strong> "{taskToDelete?.title}"</strong>?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={deleteTask}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
