import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import API from "../services/api";
import Navbar from "../components/Navbar";

const initialForm = {
  name: "",
  description: "",
  assignedTo: "",
  dueDate: "",
};

function AdminDashboard() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingTaskId, setDeletingTaskId] = useState(null);
  const [deletingEmployeeId, setDeletingEmployeeId] = useState(null);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const [employeesRes, tasksRes] = await Promise.all([
        API.get("/user/getAllEmployees"),
        API.get("/task/getAllTasks"),
      ]);
      setEmployees(employeesRes?.data?.employees || []);
      setTasks(tasksRes?.data?.tasks || []);
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Unable to load dashboard";
      toast.error(message);
      if (error?.response?.status === 401) {
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchDashboard();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      const response = await API.post(
        "/task/assignTask",
        formData
      );
      toast.success(
        response?.data?.message || "Task assigned"
      );
      setFormData(initialForm);
      fetchDashboard();
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Failed to assign task";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    const confirmed = window.confirm(
      "Delete this task? This action cannot be undone."
    );
    if (!confirmed) return;

    setDeletingTaskId(taskId);
    try {
      const response = await API.delete(
        `/task/deleteTask/${taskId}`
      );
      toast.success(
        response?.data?.message || "Task deleted"
      );
      fetchDashboard();
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Failed to delete task";
      toast.error(message);
    } finally {
      setDeletingTaskId(null);
    }
  };

  const handleDeleteEmployee = async (employeeId) => {
    const confirmed = window.confirm(
      "Delete this employee and their tasks?"
    );
    if (!confirmed) return;

    setDeletingEmployeeId(employeeId);
    try {
      const response = await API.delete(
        `/task/deleteEmployee/${employeeId}`
      );
      toast.success(
        response?.data?.message || "Employee deleted"
      );
      fetchDashboard();
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Failed to delete employee";
      toast.error(message);
    } finally {
      setDeletingEmployeeId(null);
    }
  };

  return (
    <>
      <Navbar />
      <main className="dashboard">
        <header className="dash-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Assign tasks, monitor team progress, and stay in control.</p>
          </div>
          <div className="stat-card">
            <span>Total Tasks</span>
            <strong>{tasks.length}</strong>
          </div>
        </header>

        <section className="dash-grid">
          <div className="card">
            <h2>Assign a New Task</h2>
            <form
              className="task-form"
              onSubmit={handleSubmit}
            >
              <label>
                Task Name
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Prepare monthly report"
                  required
                />
              </label>

              <label>
                Description
                <textarea
                  name="description"
                  rows="4"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Summarize milestones and blockers..."
                  required
                />
              </label>

              <label>
                Assign To
                <select
                  name="assignedTo"
                  value={formData.assignedTo}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select employee</option>
                  {employees.map((employee) => (
                    <option
                      key={employee._id}
                      value={employee._id}
                    >
                      {employee.firstName} {employee.lastName}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Due Date
                <input
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  required
                />
              </label>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
              >
                {submitting ? "Assigning..." : "Assign Task"}
              </button>
            </form>
          </div>

          <div className="card">
            <h2>Employees</h2>
            {loading ? (
              <p>Loading employees...</p>
            ) : employees.length === 0 ? (
              <p>No employees found yet.</p>
            ) : (
              <ul className="employee-list">
                {employees.map((employee) => (
                  <li key={employee._id}>
                    <div>
                      <span>
                        {employee.firstName} {employee.lastName}
                      </span>
                      <small>{employee.email}</small>
                    </div>
                    <button
                      type="button"
                      className="btn btn-light"
                      onClick={() => handleDeleteEmployee(employee._id)}
                      disabled={deletingEmployeeId === employee._id}
                    >
                      {deletingEmployeeId === employee._id
                        ? "Deleting..."
                        : "Delete"}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className="card">
          <h2>Assigned Tasks</h2>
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
                      Assigned to: {task.assignedTo?.firstName} {task.assignedTo?.lastName}
                    </span>
                    <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                    <span className={`status ${task.status?.toLowerCase().replace(" ", "-")}`}>
                      {task.status}
                    </span>
                    <button
                      type="button"
                      className="btn btn-danger w-[100px]"
                      onClick={() => handleDeleteTask(task._id)}
                      disabled={deletingTaskId === task._id}
                    >
                      {deletingTaskId === task._id ? "Deleting..." : "Delete"}
                    </button>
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

export default AdminDashboard;