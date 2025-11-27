import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Pets.css";
import { toast } from "react-toastify";

const staticPets = [
  { id: 1000, name: "Rocky", type: "Dog", age: 3, breed: "Golden Retriever", cost: 2000, description: "Friendly and active.", image: "/images/dog1.jpg" },
  { id: 1001, name: "Mittens", type: "Cat", age: 2, breed: "Siamese", cost: 1500, description: "Calm and affectionate.", image: "/images/cat1.jpg" },
  { id: 1002, name: "Finley", type: "Fish", age: 1, breed: "Guppy", cost: 300, description: "Small, colorful, and lively.", image: "/images/fish3.jpg" },
  { id: 1003, name: "Tweety", type: "Bird", age: 3, breed: "Canary", cost: 800, description: "Sings beautifully.", image: "/images/bird1.jpg" },
];

export default function Pets({ user }) {
  const [pets, setPets] = useState(staticPets);
  const [selectedType, setSelectedType] = useState("All");
  const [selectedPet, setSelectedPet] = useState(null);
  const [showCategories, setShowCategories] = useState(false);
  const [editPet, setEditPet] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const categories = ["All", "Dog", "Cat", "Bird", "Fish", "Rabbit", "Snake"];

  useEffect(() => {
    axios
      .get("http://localhost:8088/api/pets")
      .then((res) => {
        if (res.data?.length > 0) {
          const lastStaticId = staticPets[staticPets.length - 1].id;
          const fetchedPets = res.data.map((pet, i) => ({
            id: lastStaticId + 1 + i,
            ...pet,
            image: pet.imageUrl || "/images/default-pet.png",
            description: pet.description || "No description available.",
            cost: pet.cost || 1000,
          }));
          setPets([...staticPets, ...fetchedPets]);
        }
      })
      .catch((err) => console.error("Error fetching pets:", err));
  }, []);

  const filteredPets =
    selectedType === "All" ? pets : pets.filter((p) => p.type === selectedType);

  const loadRazorpay = () =>
    new Promise((resolve) => {
      if (document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]'))
        return resolve(true);
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const initializePayment = async (pet) => {
    const storedUser = user || JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      toast.warning("Please login to adopt a pet.");
      navigate("/login");
      return;
    }

    const res = await loadRazorpay();
    if (!res) {
      toast.error("Failed to load Razorpay SDK.");
      return;
    }

    try {
      const orderResponse = await axios.post(
        `http://localhost:8088/api/payments/create-order/${pet.id}`
      );
      const orderData =
        typeof orderResponse.data === "string"
          ? JSON.parse(orderResponse.data)
          : orderResponse.data;

      const options = {
        key: "rzp_test_RYsjZGpaSI78sz",
        amount: orderData.amount,
        currency: "INR",
        name: "PawfectHome",
        description: `Adopt ${pet.name}`,
        order_id: orderData.id,
        handler: async (response) => {
          const payload = {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            petId: pet.id,
            userId: storedUser.id || storedUser._id,
          };
          try {
            await axios.post("http://localhost:8088/api/payments/verify", payload);
            toast.success(`🎉 You’ve successfully adopted ${pet.name}!`);
            setSelectedPet(null);
            setTimeout(() => {
              setPets((prev) => prev.filter((p) => p.id !== pet.id));
            }, 400);
          } catch {
            toast.error("Payment verification failed.");
          }
        },
        prefill: {
          name: storedUser.username || "User",
          email: storedUser.email || "user@example.com",
          contact: storedUser.phone || "9999999999",
        },
        theme: { color: "#F37254" },
      };

      new window.Razorpay(options).open();
    } catch {
      toast.error("Failed to initiate payment.");
    }
  };

  const handleDelete = async (petId) => {
    if (!window.confirm("Are you sure you want to delete this pet?")) return;
    try {
      await axios.delete(`http://localhost:8088/api/pets/${petId}`);
      setPets((p) => p.filter((pet) => pet.id !== petId));
      toast.success("Pet deleted successfully!");
    } catch {
      toast.error("Failed to delete pet.");
    }
  };

  const handleUpdateClick = (pet) => {
    setEditPet({ ...pet });
    setImageFile(null);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setEditPet((prev) => ({
        ...prev,
        image: URL.createObjectURL(file),
      }));
    }
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!editPet.name || !editPet.type || !editPet.breed || !editPet.age || !editPet.cost) {
      toast.warn("Please fill all required fields 🐾");
      return;
    }

    const data = new FormData();
    data.append("name", editPet.name);
    data.append("type", editPet.type);
    data.append("breed", editPet.breed);
    data.append("age", editPet.age);
    data.append("description", editPet.description);
    data.append("cost", editPet.cost);

    // ✅ Only append new image if a file is selected
    if (imageFile) {
      data.append("file", imageFile);
    }

    try {
      setLoading(true);
      const res = await axios.put(`http://localhost:8088/api/pets/${editPet.id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // ✅ Keep old image if no new upload
      setPets((prev) =>
        prev.map((p) =>
          p.id === editPet.id
            ? {
                ...p,
                ...editPet,
                image: imageFile ? editPet.image : p.image,
                imageUrl: imageFile ? res.data.imageUrl : p.imageUrl,
              }
            : p
        )
      );

      toast.success("🐶 Pet updated successfully!");
      setEditPet(null);
    } catch {
      toast.error("❌ Failed to update pet.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pets-page-container">
      {user?.role === "ADMIN" && (
        <button className="btn-add add-pet-btn" onClick={() => navigate("/add-pet")}>
          ➕ Add Pet
        </button>
      )}

      {/* Category Filter */}
      <div className="category-dropdown">
        <button
          className="category-select-btn"
          onClick={() => setShowCategories(!showCategories)}
        >
          {selectedType === "All" ? "Select Category" : selectedType}
        </button>
        {showCategories && (
          <div className="category-options">
            {categories.map((option) => (
              <div
                key={option}
                className={`category-option ${selectedType === option ? "active" : ""}`}
                onClick={() => {
                  setSelectedType(option);
                  setShowCategories(false);
                }}
              >
                {option}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pets Grid */}
      <div className="pets-grid">
        {filteredPets.map((pet) => (
          <div key={pet.id} className="pet-card">
            <img
              src={pet.image}
              alt={pet.name}
              className="pet-image"
              onClick={() => setSelectedPet(pet)}
            />
            <div className="pet-info">
              <h3>{pet.name}</h3>
              <p>Breed: {pet.breed}</p>
              <p>Age: {pet.age} years</p>
              <p>Cost: ₹{pet.cost}</p>
            </div>

            {user?.role === "ADMIN" ? (
              <div className="admin-buttons">
                <button className="update-pet-btn" onClick={() => handleUpdateClick(pet)}>
                  ✏️ Update
                </button>
                <button className="delete-pet-btn" onClick={() => handleDelete(pet.id)}>
                  🗑️ Delete
                </button>
              </div>
            ) : (
              <button className="adopt-button" onClick={() => initializePayment(pet)}>
                🐾 Adopt
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Pet Details Modal */}
      {selectedPet && (
        <div className="modal" onClick={() => setSelectedPet(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close" onClick={() => setSelectedPet(null)}>
              &times;
            </span>
            <img src={selectedPet.image} alt={selectedPet.name} className="modal-image" />
            <h2>{selectedPet.name}</h2>
            <p><strong>Type:</strong> {selectedPet.type}</p>
            <p><strong>Breed:</strong> {selectedPet.breed}</p>
            <p><strong>Age:</strong> {selectedPet.age} years</p>
            <p><strong>Description:</strong> {selectedPet.description}</p>
            <p><strong>Cost:</strong> ₹{selectedPet.cost}</p>
            <button className="adopt-button" onClick={() => initializePayment(selectedPet)}>
              🐶 Adopt Now
            </button>
          </div>
        </div>
      )}

      {/* Update Modal */}
      {editPet && (
        <div className="modal">
          <div className="modal-content">
            <span className="close" onClick={() => setEditPet(null)}>
              &times;
            </span>
            <h2>Update {editPet.name}</h2>
            <form className="update-form" onSubmit={handleUpdateSubmit}>
              <label>Upload New Image (optional):</label>
              <input type="file" accept="image/*" onChange={handleImageChange} />
              <label>Name:</label>
              <input
                value={editPet.name}
                onChange={(e) => setEditPet({ ...editPet, name: e.target.value })}
              />
              <label>Type:</label>
              <input
                value={editPet.type}
                onChange={(e) => setEditPet({ ...editPet, type: e.target.value })}
              />
              <label>Breed:</label>
              <input
                value={editPet.breed}
                onChange={(e) => setEditPet({ ...editPet, breed: e.target.value })}
              />
              <label>Age:</label>
              <input
                type="number"
                value={editPet.age}
                onChange={(e) => setEditPet({ ...editPet, age: e.target.value })}
              />
              <label>Description:</label>
              <textarea
                value={editPet.description}
                onChange={(e) =>
                  setEditPet({ ...editPet, description: e.target.value })
                }
              />
              <label>Cost:</label>
              <input
                type="number"
                value={editPet.cost}
                onChange={(e) => setEditPet({ ...editPet, cost: e.target.value })}
              />
              <button type="submit" className="adopt-button" disabled={loading}>
                {loading ? "Updating..." : "💾 Save Changes"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
