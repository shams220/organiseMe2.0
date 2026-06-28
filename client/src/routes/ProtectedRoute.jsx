import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const ProtectedRoute = ({ guestOnly = false, roles = [] }) => {
  const { user } = useAuth();

  if (guestOnly && user) {
    return <Navigate to="/" replace />;
  }

  if (!guestOnly && !user) {
    return <Navigate to="/login" replace />;
  }

  if (roles.length > 0 && !roles.includes(user?.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
