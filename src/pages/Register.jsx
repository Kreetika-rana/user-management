import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    profilePic: null,
    role: "user",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      profilePic: e.target.files[0],
    });
  };

  const handleContactChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");

    setFormData({
      ...formData,
      contact: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.profilePic) {
      alert("Profile Picture is required");
      return;
    }

    let users =
      JSON.parse(localStorage.getItem("users")) || [];

    users.push(formData);

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    localStorage.setItem(
      "user",
      JSON.stringify(formData)
    );

    if (formData.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">

        <h2>Student Registration</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="contact"
            placeholder="Contact Number"
            value={formData.contact}
            maxLength="10"
            onChange={handleContactChange}
            required
          />

          <div className="file-section">
            <label className="file-label">
              Profile Picture *
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              required
            />
          </div>

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="user">
              User
            </option>

            <option value="admin">
              Admin
            </option>
          </select>

          <button type="submit">
            Register
          </button>

        </form>

      </div>
    </div>
  );
}

export default Register;