import movie1 from "../assets/movie1.jpg";
import movie2 from "../assets/movie2.jpg";
import movie3 from "../assets/movie3.jpg";
import movie4 from "../assets/movie4.jpg";
import movie5 from "../assets/movie5.jpg";
import movie6 from "../assets/movie6.jpg";
import movie7 from "../assets/movie7.jpg";
import movie8 from "../assets/movie8.jpg";
import movie9 from "../assets/movie9.jpg";
import movie10 from "../assets/movie10.jpg";
import movie11 from "../assets/movie11.jpg";
import movie12 from "../assets/movie12.jpg";

import '../styles/UserDashboard.css';
import { useNavigate } from "react-router-dom";


function UserDashboard() {
      const navigate = useNavigate();
     const handleLogout = () => {
    navigate("/"); // Redirect back to login
  };
  return (
    <div className="dashboard">
      <div className="top"><h2>Movie Dashboard</h2>
       <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button></div>
      <div className="movie-grid">
        <div className="movie-card">
          <img src={movie1} alt="Movie 1" />
          <h3>Avengers</h3>
        </div>
        <div className="movie-card">
          <img src={movie2} alt="Movie 2" />
          <h3>Spider-man</h3>
        </div>
        <div className="movie-card">
          <img src={movie3} alt="Movie 3" />
          <h3>F1</h3>
        </div>
        <div className="movie-card">
          <img src={movie4} alt="Movie 3" />
          <h3>Coolie</h3>
        </div>
        <div className="movie-card">
          <img src={movie5} alt="Movie 3" />
          <h3>Joker</h3>
        </div>
        <div className="movie-card">
          <img src={movie6} alt="Movie 3" />
          <h3>Inception</h3>
        </div>

        <div className="movie-card">
          <img src={movie7} alt="Movie 3" />
          <h3>Marco</h3>
        </div>
        <div className="movie-card">
          <img src={movie8} alt="Movie 3" />
          <h3>Raanjhanaa</h3>
        </div>
        <div className="movie-card">
          <img src={movie9} alt="Movie 3" />
          <h3>12th Fail</h3>
        </div>
        <div className="movie-card">
          <img src={movie10} alt="Movie 3" />
          <h3>Padakkalam</h3>
        </div>
        <div className="movie-card">
          <img src={movie11} alt="Movie 3" />
          <h3>Aavesham</h3>
        </div>
        <div className="movie-card">
          <img src={movie12} alt="Movie 3" />
          <h3>Vadachennai</h3>
        </div>
        

      </div>
    </div>
  );
}

export default UserDashboard;
