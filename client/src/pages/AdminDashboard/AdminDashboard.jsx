import { useEffect, useState } from "react";
import ConfirmationModal from "../../components/ConfirmationModal/ConfirmationModal";
import DashboardCard from "../../components/DashboardCard/DashboardCard";
import EmptyState from "../../components/EmptyState/EmptyState";
import Loader from "../../components/Loader/Loader";
import adminService from "../../services/adminService";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteItem, setDeleteItem] = useState(null);

  const getAdminData = async () => {
    setLoading(true);
    const [statsRes, usersRes, tasksRes] = await Promise.all([
      adminService.getStats(),
      adminService.getUsers(),
      adminService.getTasks(),
    ]);
    setStats(statsRes.data);
    setUsers(usersRes.data);
    setTasks(tasksRes.data);
    setLoading(false);
  };

  useEffect(() => {
    getAdminData();
  }, []);

  const handleDelete = async () => {
    if (deleteItem.type === "user") {
      await adminService.deleteUser(deleteItem.id);
    } else {
      await adminService.deleteTask(deleteItem.id);
    }

    setDeleteItem(null);
    getAdminData();
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="admin-page">
      <section className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>View platform users, tasks and operating statistics.</p>
      </section>

      <section className="stats-grid">
        <DashboardCard title="Users" value={stats.totalUsers} note="Registered accounts" />
        <DashboardCard title="Admins" value={stats.adminUsers} note="Admin users" />
        <DashboardCard title="Tasks" value={stats.totalTasks} note="All tasks" />
        <DashboardCard title="Completed" value={stats.completedTasks} note="Finished tasks" />
        <DashboardCard title="Pending" value={stats.pendingTasks} note="Open tasks" />
      </section>

      <section className="admin-grid">
        <div className="admin-panel">
          <h2>Users</h2>
          {users.length === 0 ? (
            <EmptyState title="No users" message="No accounts found." />
          ) : (
            users.map((user) => (
              <div className="admin-row" key={user._id}>
                <div>
                  <strong>{user.name}</strong>
                  <span>{user.email}</span>
                </div>
                <button type="button" onClick={() => setDeleteItem({ type: "user", id: user._id })}>
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
        <div className="admin-panel">
          <h2>Tasks</h2>
          {tasks.length === 0 ? (
            <EmptyState title="No tasks" message="No tasks found." />
          ) : (
            tasks.map((task) => (
              <div className="admin-row" key={task._id}>
                <div>
                  <strong>{task.title}</strong>
                  <span>{task.createdBy?.email || "Unknown user"}</span>
                </div>
                <button type="button" onClick={() => setDeleteItem({ type: "task", id: task._id })}>
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      <ConfirmationModal
        open={Boolean(deleteItem)}
        title="Confirm Delete"
        message="This action cannot be undone."
        onClose={() => setDeleteItem(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default AdminDashboard;
