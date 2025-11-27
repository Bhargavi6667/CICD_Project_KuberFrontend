import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

export default function Profile({ user, onLogout }) {
  const [adoptedPets, setAdoptedPets] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      axios
        .get(`http://localhost:8088/api/users/${user.id}/adopted-pets`)
        .then((res) => setAdoptedPets(res.data))
        .catch((err) => console.error("Error fetching adopted pets:", err));
    }
  }, [user]);

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="profile-section">
      <h2>Welcome, {user.username}!</h2>

      <div className="account-form">
        <div>
          <label>Username:</label>
          <input value={user.username} readOnly />
        </div>
        <div>
          <label>Email:</label>
          <input value={user.email} readOnly />
        </div>
        <div>
          <label>Role:</label>
          <input value={user.role} readOnly />
        </div>
      </div>

      <h3>My Adopted Pets 🐾</h3>
      <div className="pets-grid">
        {adoptedPets.length > 0 ? (
          adoptedPets.map((pet) => (
            <div key={pet.id} className="pet-card">
              <img src={pet.imageUrl || "/images/default-pet.png"} alt={pet.name} />
              <div className="pet-info">
                <h4>{pet.name}</h4>
                <p>{pet.breed}</p>
              </div>
            </div>
          ))
        ) : (
          <p>You haven’t adopted any pets yet.</p>
        )}
      </div>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}
