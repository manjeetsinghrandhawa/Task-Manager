/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import API from "../services/api";
import Navbar from "../components/Navbar";

const statusOptions = ["Pending", "In Progress", "Completed"];

function EmployeeDashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await API.get("/task/getMyTasks");
      setTasks(response?.data?.tasks || []);
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Unable to load tasks";
      toast.error(message);
      if (error?.response?.status === 401) {
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleStatusChange = async (taskId, status) => {
    setUpdatingId(taskId);
    try {
      const response = await API.put(
        `/task/updateTaskStatus/${taskId}`,
        { status }
      );
      toast.success(
        response?.data?.message || "Status updated"
      );
      setTasks((prev) =>
        prev.map((task) =>
          task._id === taskId
            ? { ...task, status }
            : task
        )
      );
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Failed to update status";
      toast.error(message);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <>
      <Navbar />
      <main className="dashboard">
        <header className="dash-header">
          <div>
            <h1>Employee Dashboard</h1>
            <p>Review your tasks, update status, and stay on track.</p>
          </div>
          <div className="stat-card">
            <span>My Tasks</span>
            <strong>{tasks.length}</strong>
          </div>
        </header>

        <section className="card">
          <h2>My Task List</h2>
          {loading ? (
            <p>Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <p>No tasks assigned yet.</p>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <article
                  key={task._id}
                  className="task-item"
                >
                  <div>
                    <h3>{task.name}</h3>
                    <p>{task.description}</p>
                  </div>
                  <div className="task-meta">
                    <span>
                      Assigned by: {task.assignedBy?.firstName} {task.assignedBy?.lastName}
                    </span>
                    <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                    <div className="status-row">
                      <select
                        value={task.status || "Pending"}
                        onChange={(event) =>
                          handleStatusChange(
                            task._id,
                            event.target.value
                          )
                        }
                        disabled={updatingId === task._id}
                      >
                        {statusOptions.map((status) => (
                          <option
                            key={status}
                            value={status}
                          >
                            {status}
                          </option>
                        ))}
                      </select>
                      <span className={`status ${task.status?.toLowerCase().replace(" ", "-")}`}>
                        {task.status || "Pending"}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}

export default EmployeeDashboard;