import "./AuthCard.css";

const AuthCard = ({ title, subtitle, children }) => {
  return (
    <section className="auth-card">
      <div className="auth-card-header">
        <span className="auth-mark">MC</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {children}
    </section>
  );
};

export default AuthCard;
