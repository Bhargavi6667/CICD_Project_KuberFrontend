import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

export default function Signup() {
  const [inputs, setInputs] = useState({
    username: "",
    email: "",
    password: "",
    role: "USER",
  });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8088/api/auth/signup", inputs, {
        withCredentials: true,
      });
      setIsError(false);
      const backendMessage = res.data.message || "Signup successful!";
      setMessage(`${backendMessage} Redirecting to login...`);
      setIsRedirecting(true);

      setInputs({
        username: "",
        email: "",
        password: "",
        role: "USER",
      });

      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      setIsError(true);
      const errMsg = err.response?.data?.message || "Signup error. Please try again.";
      setMessage(errMsg);
    }
  };

  return (
    <div className="signup-container">
      <form className="signup-box" onSubmit={handleSubmit}>
        <h2>Signup</h2>
        <input
          name="username"
          value={inputs.username}
          onChange={handleChange}
          placeholder="Username"
          required
        />
        <input
          name="email"
          value={inputs.email}
          onChange={handleChange}
          placeholder="Email"
          type="email"
          required
        />
        <input
          name="password"
          value={inputs.password}
          onChange={handleChange}
          placeholder="Password"
          type="password"
          required
        />
        <select name="role" value={inputs.role} onChange={handleChange}>
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
        </select>
        <button type="submit" disabled={isRedirecting}>
          {isRedirecting ? "Redirecting..." : "Sign Up"}
        </button>

        {/* Already have an account link */}
        <p className="signup-login-link">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            style={{ cursor: "pointer", color: "var(--primary-color)" }}
          >
            Login
          </span>
        </p>

        {message && (
          <div className={`signup-message ${isError ? "error" : "success"}`}>
            {message}
          </div>
        )}
      </form>
    </div>
  );
}
