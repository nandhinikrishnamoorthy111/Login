import { useNavigate } from "react-router-dom";
import "../styles/AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/"); // back to login
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h2>Admin Dashboard</h2>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="admin-content">
        <section className="stats">
          <h3>Site Statistics</h3>
          <ul>
            <li>Total Users: 120</li>
            <li>Movies Uploaded: 45</li>
            <li>Active Sessions: 8</li>
          </ul>
        </section>

        <section className="controls">
          <h3>Admin Controls</h3>
          <button className="control-btn">Add New Movie</button>
          <button className="control-btn">Remove Movie</button>
          <button className="control-btn">Manage Users</button>
        </section>

        <section className="notifications">
          <h3>Recent Notifications</h3>
          <p>✔ User123 logged in successfully</p>
          <p>✔ Admin added "Inception"</p>
          <p>✖ Failed login attempt detected</p>
        </section>
      </div>
    </div>
  );
}

export default AdminDashboard;
