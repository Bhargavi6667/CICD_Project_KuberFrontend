import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [isLogin, setIsLogin] = useState(true); // toggle between login/signup
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: "",
  });

  // handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        // login request
        const response = await axios.post("http://localhost:8080/api/auth/login", {
          username: formData.username,
          password: formData.password,
        });
        alert("Login successful! 🎉");
        console.log(response.data);
      } else {
        // signup request
        const response = await axios.post("http://localhost:8080/api/auth/signup", {
          username: formData.username,
          email: formData.email,
          password: formData.password,
        });
        alert("Signup successful! Please login now.");
        console.log(response.data);
        setIsLogin(true); // switch to login form
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Try again!");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "20px" }}>
      <h2>{isLogin ? "Login" : "Sign Up"}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

        {!isLogin && (
          <div>
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required={!isLogin}
            />
          </div>
        )}

        <div>
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">{isLogin ? "Login" : "Sign Up"}</button>
      </form>

      <p style={{ marginTop: "10px" }}>
        {isLogin ? "New user?" : "Already have an account?"}{" "}
        <button onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Sign Up" : "Login"}
        </button>
      </p>
    </div>
  );
}

export default Login;
