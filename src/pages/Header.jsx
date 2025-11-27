import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

export default function Header({ user, onLogout }) {
  return (
    <header className="top-bar">
      <div className="logo">PawfectHome</div>
      <nav className="nav-menu">
        <Link to="/">Home</Link>
        <Link to="/pets">Pets</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/about">About</Link>

        {!user ? (
          <>
            <Link className="nav-btn login-btn" to="/login">Login</Link>
            <Link className="nav-btn signup-btn" to="/signup">Signup</Link>
          </>
        ) : (
          <>
            <Link className="nav-btn profile-btn" to="/profile">{user.username || "Profile"}</Link>
          </>
        )}
      </nav>
    </header>
  );
}
