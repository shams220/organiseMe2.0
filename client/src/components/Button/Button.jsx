import "./Button.css";

const Button = ({ children, loading = false, className = "", ...rest }) => {
  return (
    <button className={`btn ${className}`} disabled={loading} {...rest}>
      {loading ? "Please wait..." : children}
    </button>
  );
};

export default Button;
