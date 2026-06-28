import api from "./api";

const getTasks = async (params) => {
  const response = await api.get("/tasks", { params });
  return response.data;
};

const getTask = async (id) => {
  const response = await api.get(`/tasks/${id}`);
  return response.data;
};

const createTask = async (data) => {
  const response = await api.post("/tasks", data);
  return response.data;
};

const updateTask = async (id, data) => {
  const response = await api.put(`/tasks/${id}`, data);
  return response.data;
};

const deleteTask = async (id) => {
  const response = await api.delete(`/tasks/${id}`);
  return response.data;
};

const getDashboard = async () => {
  const response = await api.get("/tasks/dashboard");
  return response.data;
};

const taskService = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  getDashboard,
};

export default taskService;
