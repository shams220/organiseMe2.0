import { createContext, useEffect, useState } from "react";
import authService from "../services/authService";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loginUser = async (formData) => {
    const response = await authService.login(formData);
    localStorage.setItem("accessToken", response.data.accessToken);
    setUser(response.data.user);
    return response;
  };

  const registerUser = async (formData) => {
    return await authService.register(formData);
  };

  const logoutUser = async () => {
    await authService.logout();
    localStorage.removeItem("accessToken");
    setUser(null);
  };

  const checkAuth = async () => {
    try {
      let token = localStorage.getItem("accessToken");

      if (!token) {
        const refreshResponse = await authService.refreshToken();
        token = refreshResponse.data.accessToken;
        localStorage.setItem("accessToken", token);
        setUser(refreshResponse.data.user);
        return;
      }

      const response = await authService.getCurrentUser();
      setUser(response.data.user);
    } catch (error) {
      localStorage.removeItem("accessToken");
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        loginUser,
        registerUser,
        logoutUser,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
