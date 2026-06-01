import React from "react";
import "./UserDashboard.css";

function UserDashboard() {
  const user =
    JSON.parse(localStorage.getItem("user"));

  return (
    <div className="dashboard-container">

      <div className="dashboard-card">

        <div className="profile-section">

          <div className="avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>

          <h1>Welcome, {user?.name}</h1>

          <p>Student Portal Dashboard</p>

        </div>

        <div className="info-section">

          <div className="info-box">
            <h3>Name</h3>
            <p>{user?.name}</p>
          </div>

          <div className="info-box">
            <h3>Email</h3>
            <p>{user?.email}</p>
          </div>

          <div className="info-box">
            <h3>Contact</h3>
            <p>{user?.contact}</p>
          </div>

          <div className="info-box">
            <h3>Role</h3>
            <p>{user?.role}</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default UserDashboard;