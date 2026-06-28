import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Badge from "../../components/Badge/Badge";
import Loader from "../../components/Loader/Loader";
import taskService from "../../services/taskService";
import "./TaskDetails.css";

const TaskDetails = () => {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  const getTask = async () => {
    const response = await taskService.getTask(id);
    setTask(response.data);
    setLoading(false);
  };

  useEffect(() => {
    getTask();
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="details-page">
      <Link to="/tasks">Back to tasks</Link>
      <section className="details-card">
        <div className="details-head">
          <h1>{task.title}</h1>
          <div>
            <Badge type={task.priority}>{task.priority}</Badge>
            <Badge type={task.status}>{task.status}</Badge>
          </div>
        </div>
        <p>{task.description}</p>
        <div className="details-grid">
          <span>Category: {task.category}</span>
          <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
          <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
        </div>
      </section>
    </div>
  );
};

export default TaskDetails;
