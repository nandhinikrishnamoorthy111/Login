import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "../components/Modal";
import "../styles/Login.css";

function Login() {
  const USERS = {
    user: { username: "user01", password: "userenter" },
    admin: { username: "admin01", password: "adminenter" }
  };

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === USERS.user.username && password === USERS.user.password) {
      setModalMessage("User Logged In Successfully!");
      setShowModal(true);
      setTimeout(() => navigate("/user"), 1500);
    } else if (username === USERS.admin.username && password === USERS.admin.password) {
      setModalMessage("Admin Logged In Successfully!");
      setShowModal(true);
      setTimeout(() => navigate("/admin"), 1500);
    } else {
      setModalMessage("Unauthorized Access! Try Again.");
      setShowModal(true);
      setTimeout(() => navigate("/"), 1000);
    }
  };

  return (
    <div className="login-page">
      {!showModal && (
        <div className="card">
          <h2>Login</h2>
          <form onSubmit={handleLogin}>
            <p>Username</p>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <p>Password</p>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Login</button>
          </form>
        </div>
      )}

      {showModal && (
        <Modal message={modalMessage} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}


export default Login;
