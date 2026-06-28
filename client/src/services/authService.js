import api from "./api";

const register = async (data) => {
  const response = await api.post("/auth/register", data);
  return response.data;
};

const login = async (data) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};

const logout = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};

const refreshToken = async () => {
  const response = await api.post("/auth/refresh-token");
  return response.data;
};

const getCurrentUser = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};

const authService = {
  register,
  login,
  logout,
  refreshToken,
  getCurrentUser,
};

export default authService;
