import "./Badge.css";

const Badge = ({ children, type = "default" }) => {
  return <span className={`badge ${type}`}>{children}</span>;
};

export default Badge;
