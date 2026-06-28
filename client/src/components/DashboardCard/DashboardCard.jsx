import "./DashboardCard.css";

const DashboardCard = ({ title, value, note }) => {
  return (
    <article className="dashboard-card">
      <p>{title}</p>
      <h3>{value}</h3>
      <span>{note}</span>
    </article>
  );
};

export default DashboardCard;
