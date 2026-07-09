import { useAuth } from "../../hooks/useAuth";
import { useTheme } from "../../hooks/useTheme";
import "./Navbar.css";

const Navbar = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="navbar">
      <div>
        <h2>Admin Workspace</h2>
        <p>Plan, track and finish your tasks.</p>
      </div>
      <div className="navbar-actions">
        <button type="button" onClick={toggleTheme}>
          {theme === "light" ? "Dark" : "Light"}
        </button>
        <span>{user?.name}</span>
      </div>
    </header>
  );
};

export default Navbar;
