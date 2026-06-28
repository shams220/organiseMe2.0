import { useEffect, useMemo, useState } from "react";
import Button from "../../components/Button/Button";
import ConfirmationModal from "../../components/ConfirmationModal/ConfirmationModal";
import EmptyState from "../../components/EmptyState/EmptyState";
import Filter from "../../components/Filter/Filter";
import Loader from "../../components/Loader/Loader";
import Modal from "../../components/Modal/Modal";
import Pagination from "../../components/Pagination/Pagination";
import SearchBar from "../../components/SearchBar/SearchBar";
import TaskCard from "../../components/TaskCard/TaskCard";
import TaskForm from "../../components/TaskForm/TaskForm";
import taskService from "../../services/taskService";
import "./Tasks.css";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    category: "",
    status: "",
    priority: "",
    sort: "newest",
  });

  const getTasks = async () => {
    setLoading(true);
    const response = await taskService.getTasks({ search, ...filters });
    setTasks(response.data);
    setLoading(false);
  };

  useEffect(() => {
    getTasks();
    setPage(1);
  }, [search, filters]);

  const paginatedTasks = useMemo(() => {
    const start = (page - 1) * 6;
    return tasks.slice(start, start + 6);
  }, [tasks, page]);

  const totalPages = Math.ceil(tasks.length / 6);

  const openAddModal = () => {
    setSelectedTask(null);
    setModalOpen(true);
  };

  const openEditModal = (task) => {
    setSelectedTask(task);
    setModalOpen(true);
  };

  const handleSubmit = async (data) => {
    if (selectedTask) {
      await taskService.updateTask(selectedTask._id, data);
    } else {
      await taskService.createTask(data);
    }
    setModalOpen(false);
    getTasks();
  };

  const handleToggle = async (task) => {
    await taskService.updateTask(task._id, {
      ...task,
      status: task.status === "Completed" ? "Pending" : "Completed",
    });
    getTasks();
  };

  const handleDelete = async () => {
    await taskService.deleteTask(selectedTask._id);
    setDeleteOpen(false);
    setSelectedTask(null);
    getTasks();
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="tasks-page">
      <div className="tasks-header">
        <div>
          <h1>Tasks</h1>
          <p>Create, filter, sort and finish tasks without leaving the page.</p>
        </div>
        <Button type="button" onClick={openAddModal}>
          Add Task
        </Button>
      </div>

      <div className="tasks-tools">
        <SearchBar value={search} onChange={setSearch} />
        <Filter filters={filters} onChange={setFilters} />
      </div>

      {tasks.length === 0 ? (
        <EmptyState title="No tasks found" message="Try a new search or create a fresh task." />
      ) : (
        <div className="tasks-list">
          {paginatedTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={openEditModal}
              onDelete={(item) => {
                setSelectedTask(item);
                setDeleteOpen(true);
              }}
              onToggle={handleToggle}
            />
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />

      <Modal
        open={modalOpen}
        title={selectedTask ? "Edit Task" : "Add Task"}
        onClose={() => setModalOpen(false)}
      >
        <TaskForm task={selectedTask} onSubmit={handleSubmit} />
      </Modal>

      <ConfirmationModal
        open={deleteOpen}
        title="Delete Task"
        message="This task will be permanently deleted."
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default Tasks;
