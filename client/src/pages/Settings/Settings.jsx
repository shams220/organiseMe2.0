import { useTheme } from "../../hooks/useTheme";
import "./Settings.css";

const Settings = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="settings-page">
      <section className="settings-card">
        <div>
          <h1>Settings</h1>
          <p>Theme selection is saved on this device.</p>
        </div>
        <button type="button" onClick={toggleTheme}>
          Switch to {theme === "light" ? "Dark" : "Light"} Theme
        </button>
      </section>
    </div>
  );
};

export default Settings;
