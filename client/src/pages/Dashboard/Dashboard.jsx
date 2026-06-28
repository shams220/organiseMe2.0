import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardCard from "../../components/DashboardCard/DashboardCard";
import EmptyState from "../../components/EmptyState/EmptyState";
import Loader from "../../components/Loader/Loader";
import TaskCard from "../../components/TaskCard/TaskCard";
import taskService from "../../services/taskService";
import "./Dashboard.css";

const Dashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  const getDashboard = async () => {
    try {
      const response = await taskService.getDashboard();
      setDashboard(response.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDashboard();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="page">
      <section className="welcome-card">
        <div>
          <h1>Today's focus</h1>
          <p>Review the work that matters now and keep the rest moving.</p>
        </div>
        <Link to="/tasks">Manage Tasks</Link>
      </section>

      <section className="stats-grid">
        <DashboardCard title="Total Tasks" value={dashboard.totalTasks} note="All saved tasks" />
        <DashboardCard title="Today" value={dashboard.todaysTasks.length} note="Due today" />
        <DashboardCard title="Upcoming" value={dashboard.upcomingTasks.length} note="Next deadlines" />
        <DashboardCard title="Completed" value={dashboard.completedTasks} note="Finished work" />
        <DashboardCard title="Pending" value={dashboard.pendingTasks} note="Needs attention" />
      </section>

      <section className="bento-grid">
        <div className="panel">
          <h2>Recent Tasks</h2>
          {dashboard.recentTasks.length === 0 ? (
            <EmptyState title="No tasks yet" message="Create your first task from the Tasks page." />
          ) : (
            <div className="task-list">
              {dashboard.recentTasks.map((task) => (
                <TaskCard key={task._id} task={task} onEdit={() => {}} onDelete={() => {}} onToggle={() => {}} />
              ))}
            </div>
          )}
        </div>
        <div className="panel">
          <h2>Upcoming Tasks</h2>
          {dashboard.upcomingTasks.length === 0 ? (
            <EmptyState title="No upcoming tasks" message="Your schedule is clear." />
          ) : (
            <div className="mini-list">
              {dashboard.upcomingTasks.map((task) => (
                <Link key={task._id} to={`/tasks/${task._id}`}>
                  {task.title}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
