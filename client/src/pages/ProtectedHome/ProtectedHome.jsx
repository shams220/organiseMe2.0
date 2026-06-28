import { useNavigate } from "react-router-dom";
import Button from "../../components/Button/Button";
import { useAuth } from "../../hooks/useAuth";
import "./ProtectedHome.css";

const ProtectedHome = () => {
  const navigate = useNavigate();
  const { user, logoutUser } = useAuth();

  const handleLogout = async () => {
    await logoutUser();
    navigate("/login");
  };

  return (
    <main className="protected-page">
      <section className="protected-card">
        <span className="protected-badge">{user?.role}</span>
        <h1>Hello, {user?.name}</h1>
        <p>Your authentication is active. Task features start in Phase 4.</p>
        <Button type="button" onClick={handleLogout}>
          Logout
        </Button>
      </section>
    </main>
  );
};

export default ProtectedHome;
