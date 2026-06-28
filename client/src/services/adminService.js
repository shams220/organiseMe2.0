import api from "./api";

const getStats = async () => {
  const response = await api.get("/admin/stats");
  return response.data;
};

const getUsers = async () => {
  const response = await api.get("/admin/users");
  return response.data;
};

const getTasks = async () => {
  const response = await api.get("/admin/tasks");
  return response.data;
};

const deleteUser = async (id) => {
  const response = await api.delete(`/admin/users/${id}`);
  return response.data;
};

const deleteTask = async (id) => {
  const response = await api.delete(`/admin/tasks/${id}`);
  return response.data;
};

const adminService = {
  getStats,
  getUsers,
  getTasks,
  deleteUser,
  deleteTask,
};

export default adminService;
