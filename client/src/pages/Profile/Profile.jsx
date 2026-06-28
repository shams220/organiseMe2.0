import { useAuth } from "../../hooks/useAuth";
import "./Profile.css";

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="profile-page">
      <section className="profile-card">
        <span>{user?.role}</span>
        <h1>{user?.name}</h1>
        <p>{user?.email}</p>
      </section>
    </div>
  );
};

export default Profile;
