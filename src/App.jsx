import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./pages/Header";
import Home from "./pages/Home";
import Pets from "./pages/Pets";
import PetDetails from "./pages/PetDetails";
import Favorites from "./pages/Favorites";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AddPet from "./pages/AddPet";
import Profile from "./pages/Profile";
import { PetsProvider } from "./context/PetsContext";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));

    // 🔹 Global override for alert()
    window.alert = (msg) => toast(msg);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <PetsProvider>
      <Header user={user} onLogout={handleLogout} />

      <main style={{ minHeight: "80vh" }}>
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/pets" element={<Pets user={user} />} />
          <Route path="/pets/:id" element={<PetDetails user={user} />} />
          <Route path="/favorites" element={<Favorites user={user} />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<Signup onLogin={handleLogin} />} />
          <Route path="/add-pet" element={<AddPet user={user} />} />
          <Route path="/profile" element={<Profile user={user} onLogout={handleLogout} />} />
        </Routes>
      </main>

      <footer style={{ textAlign: "center", padding: "16px" }}>
        © {new Date().getFullYear()} PawfectHome. All rights reserved.
      </footer>

      {/* 🔹 Toast container added once globally */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />
    </PetsProvider>
  );
}
