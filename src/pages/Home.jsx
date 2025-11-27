// src/pages/Home.jsx (Pet Adoption - Final Clean Version)
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { usePets } from "../context/PetsContext";
import PetCard from "../components/PetCard";
import "./Home.css";

export default function Home() {
  const { pets } = usePets();
  const featured = pets.slice(0, 3);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (pets.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % pets.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [pets]);

  if (pets.length === 0) {
    return (
      <div className="home-container">
        <div className="hero-banner">
          <h1>“Get Love, Give Love”</h1>
          <p>Loading pets... please wait 🐾</p>
        </div>
      </div>
    );
  }

  const currentPet = pets[currentIndex];

  return (
    <div className="home-container">
      {/* 1. HERO BANNER SECTION */}
      <div className="hero-banner">
        <h1>“Get Love, Give Love”</h1>
        <p>
          Discover pets full of love, loyalty, and joy — your perfect companion
          is just one click away.
        </p>
        <Link to="/pets" className="hero-button">
          Adopt Now
        </Link>
      </div>

      {/* 🐾 1.5 SLIDING PET BANNER SECTION (NEW) */}
      {currentPet && (
        <div className="pet-slide-banner">
          <button
            className="slide-nav left"
            onClick={() =>
              setCurrentIndex((currentIndex - 1 + pets.length) % pets.length)
            }
          >
            ❮
          </button>

          <div className="slide-content">
            <div className="slide-image">
              <img
                src={
                  currentPet.imageUrl ||
                  currentPet.image ||
                  "/images/default-pet.png"
                }
                alt={currentPet.name}
              />
            </div>
            <div className="slide-details">
              <h2>{currentPet.name || "Unknown"}</h2>
              <p>Breed: {currentPet.breed || "N/A"}</p>
              <p>Cost: ₹{currentPet.cost || "N/A"}</p>
              <Link to="/pets" className="slide-adopt-btn">
                Adopt
              </Link>
            </div>
          </div>

          <button
            className="slide-nav right"
            onClick={() =>
              setCurrentIndex((currentIndex + 1) % pets.length)
            }
          >
            ❯
          </button>
        </div>
      )}

      {/* 2. FEATURED GRID SECTION */}
      <h2 className="section-title">Looking for Homes!!</h2>
      <div className="pet-grid">
        {featured.map((p) => (
          <div key={p.id} className="pet-grid-item">
            <PetCard pet={p} />
          </div>
        ))}
      </div>

      {pets.length > 3 && (
        <div
          className="view-more-container"
          style={{ textAlign: "center", marginTop: "30px" }}
        >
          <Link to="/pets" className="hero-button">
            View All {pets.length} Available Pets →
          </Link>
        </div>
      )}
    </div>
  );
}
