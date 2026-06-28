import { Link } from "react-router-dom";
import "./NotFound.css";

const NotFound = () => {
  return (
    <main className="status-page">
      <section className="status-card">
        <h1>404</h1>
        <p>The page you are looking for does not exist.</p>
        <Link to="/login">Go to login</Link>
      </section>
    </main>
  );
};

export default NotFound;
