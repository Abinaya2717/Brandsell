import React, { useState } from "react";
import "../styles/Login.css";

function Loginpage() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    role: "buyer",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", formData);
    alert(`Logged in as ${formData.role}`);
  };

  return (
    <div className="login-container">
      <div className="glass-card">
        <h2>Sign In</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <div className="role-select">
            <label>
              <input
                type="radio"
                name="role"
                value="buyer"
                checked={formData.role === "buyer"}
                onChange={handleChange}
              />
              Buyer
            </label>

            <label>
              <input
                type="radio"
                name="role"
                value="seller"
                checked={formData.role === "seller"}
                onChange={handleChange}
              />
              Seller
            </label>
          </div>

          <button type="submit">LOGIN</button>
        </form>
      </div>
    </div>
  );
}

export default Loginpage;