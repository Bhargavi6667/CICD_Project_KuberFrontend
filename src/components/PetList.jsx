import React from "react";

const pets = [
  { id: 1, name: "Bella", type: "Dog", age: 2 },
  { id: 2, name: "Milo", type: "Cat", age: 1 },
  { id: 3, name: "Charlie", type: "Dog", age: 3 },
  { id: 4, name: "Luna", type: "Rabbit", age: 1 },
];

function PetList() {
  const handleAdopt = (petName) => {
    alert(`You have adopted ${petName} 🐾`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Available Pets for Adoption 🐶🐱🐰</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {pets.map((pet) => (
          <div
            key={pet.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
              width: "200px",
              textAlign: "center",
              boxShadow: "2px 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{pet.name}</h3>
            <p>Type: {pet.type}</p>
            <p>Age: {pet.age} years</p>
            <button onClick={() => handleAdopt(pet.name)}>Adopt</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PetList;
