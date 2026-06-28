import { Link } from "react-router-dom";
import "./Unauthorized.css";

const Unauthorized = () => {
  return (
    <main className="status-page">
      <section className="status-card">
        <h1>Unauthorized</h1>
        <p>You do not have permission to access this page.</p>
        <Link to="/login">Go to login</Link>
      </section>
    </main>
  );
};

export default Unauthorized;
