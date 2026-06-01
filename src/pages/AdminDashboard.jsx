import React, { useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );

  const deleteUser = (index) => {
    const updatedUsers = users.filter(
      (_, i) => i !== index
    );

    setUsers(updatedUsers);

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );
  };

  const editUser = (index) => {
    const newName = prompt(
      "Enter New Name",
      users[index].name
    );

    if (!newName) return;

    const updatedUsers = [...users];

    updatedUsers[index].name = newName;

    setUsers(updatedUsers);

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );
  };

  return (
    <div className="dashboard">

      <div className="dashboard-header">

        <div>
          <h1>Admin Dashboard</h1>
          <p>Manage registered users</p>
        </div>

        <div className="user-count">
          <h3>Total Users</h3>
          <span>{users.length}</span>
        </div>

      </div>

      <div className="table-card">

        <div className="search-bar">

          <input
            type="text"
            placeholder="Search by name or email..."
          />

        </div>

        <table>

          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {users.map((user, index) => (

              <tr key={index}>

                <td>{index + 1}</td>

                <td>
                  <div className="name-cell">

                    <div className="avatar">
                      {user.name.charAt(0).toUpperCase()}
                    </div>

                    {user.name}

                  </div>
                </td>

                <td>{user.email}</td>

                <td>

                  <button
                    className="edit-btn"
                    onClick={() =>
                      editUser(index)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteUser(index)
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AdminDashboard;