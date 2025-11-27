import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const PetsContext = createContext();

export function PetsProvider({ children }) {
  const [pets, setPets] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites") || "[]");
    } catch {
      return [];
    }
  });
  const [adoptedPets, setAdoptedPets] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("adoptedPets") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const loadPets = async () => {
      try {
        // ✅ Static pets (your provided list)
        const staticPets = [
          { id: 1000, name: "Rocky", type: "Dog", age: 3, breed: "Golden Retriever", cost: 2000, description: "Friendly and active.", image: "/images/dog1.jpg" },
          { id: 1001, name: "Mittens", type: "Cat", age: 2, breed: "Siamese", cost: 1500, description: "Calm and affectionate.", image: "/images/cat1.jpg" },
          { id: 1002, name: "Finley", type: "Fish", age: 1, breed: "Guppy", cost: 300, description: "Small, colorful, and lively.", image: "/images/fish3.jpg" },
          { id: 1003, name: "Tweety", type: "Bird", age: 3, breed: "Canary", cost: 800, description: "Sings beautifully.", image: "/images/bird1.jpg" },
        ];

        // ✅ Backend pets
        const backendPets = await axios
          .get("http://localhost:8088/api/pets")
          .then((r) =>
            r.data.map((pet) => ({
              ...pet,
              image: pet.imageUrl || "/images/default-pet.png", // normalize
            }))
          );

        // ✅ Combine unique pets
        const combined = [
          ...staticPets,
          ...backendPets.filter(
            (b) => !staticPets.some((s) => s.name === b.name)
          ),
        ];

        console.log("🐾 Combined Pets:", combined);
        setPets(combined);
      } catch (err) {
        console.error("❌ Error loading pets:", err);
        setPets([]);
      }
    };

    loadPets();
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("adoptedPets", JSON.stringify(adoptedPets));
  }, [adoptedPets]);

  const toggleFavorite = (petId) => {
    setFavorites((prev) =>
      prev.includes(petId)
        ? prev.filter((id) => id !== petId)
        : [...prev, petId]
    );
  };

  const adoptPet = (petId) => {
    if (!adoptedPets.includes(petId)) {
      setAdoptedPets((prev) => [...prev, petId]);
    }
  };

  const addPet = (newPet) => {
    const petWithId = { id: Date.now(), ...newPet };
    setPets((prev) => [...prev, petWithId]);
  };

  return (
    <PetsContext.Provider
      value={{ pets, favorites, toggleFavorite, adoptedPets, adoptPet, addPet }}
    >
      {children}
    </PetsContext.Provider>
  );
}

export const usePets = () => useContext(PetsContext);
