import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./AddPet.css";

export default function AddPet() {
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    age: "",
    breed: "",
    description: "",
    cost: "", // ✅ Added cost field
  });

  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.type || !formData.age || !formData.breed || !formData.cost) {
      toast.warn("Please fill all required fields 🐾");
      return;
    }

    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    if (imageFile) data.append("file", imageFile);

    try {
      setLoading(true);
      await axios.post("http://localhost:8088/api/pets/upload", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("🐶 Pet added successfully!");
      setTimeout(() => navigate("/pets"), 1500);
    } catch (err) {
      toast.error("❌ Failed to add pet. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-pet-page">
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar />
      <h2>Add a New Pet</h2>
      <form className="add-pet-form" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
        <input type="text" name="type" placeholder="Type (Dog/Cat...)" onChange={handleChange} required />
        <input type="number" name="age" placeholder="Age" onChange={handleChange} required />
        <input type="text" name="breed" placeholder="Breed" onChange={handleChange} required />
        <input
          type="number"
          name="cost"
          placeholder="Cost (₹)"
          onChange={handleChange}
          required
        /> {/* ✅ Cost input */}
        <textarea name="description" placeholder="Description" onChange={handleChange}></textarea>
        <input type="file" accept="image/*" onChange={handleFileChange} />

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? "Uploading..." : "Add Pet"}
        </button>
      </form>
    </div>
  );
}
