import React, { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/ManageUsers.css";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("https://serv-ease.onrender.com/api/admin/users");
        console.log("Users from backend:", res.data);

        if (res.data && res.data.success && Array.isArray(res.data.users)) {
          setUsers(res.data.users);
        } else if (Array.isArray(res.data)) {
          setUsers(res.data);
        } else {
          console.warn("Unexpected response format:", res.data);
          setUsers([]);
        }
      } catch (err) {
        console.error("Error fetching users:", err);
        setUsers([]);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleRoleUpdate = async (userId, newRole) => {
    try {
      const res = await axios.put(
        `https://serv-ease.onrender.com/api/admin/users/${userId}`,
        { role: newRole }
      );

      if (res.data.success) {
        setUsers(
          users.map((user) =>
            user._id === userId ? { ...user, role: newRole } : user
          )
        );
        alert(`User role updated to ${newRole}`);
      }
    } catch (err) {
      console.error("Error updating user role:", err);
      alert("Failed to update user role");
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    try {
      const res = await axios.delete(
        `https://serv-ease.onrender.com/api/admin/users/${userId}`
      );

      if (res.data.success) {
        setUsers(users.filter((user) => user._id !== userId));
        alert("User deleted successfully");
      }
    } catch (err) {
      console.error("Error deleting user:", err);
      alert("Failed to delete user");
    }
  };

  if (loading) return <p className="manage-users-loading">Loading users...</p>;

  return (
    <div className="manage-users">
      <h1>Manage Users</h1>
      <p className="total-users">Total Users: {users.length}</p>

      {users.length === 0 ? (
        <p className="no-users">No users found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name || "N/A"}</td>
                <td>{user.email || "N/A"}</td>
                <td>
                  <span
                    className={`role-badge ${
                      user.role === "admin" ? "role-admin" : "role-user"
                    }`}
                  >
                    {user.role || "user"}
                  </span>
                </td>
                <td>
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "N/A"}
                </td>
                <td>
                  <div className="actions">
                    <button
                      onClick={() =>
                        handleRoleUpdate(
                          user._id,
                          user.role === "admin" ? "user" : "admin"
                        )
                      }
                      className={`btn ${
                        user.role === "admin" ? "btn-user" : "btn-admin"
                      }`}
                    >
                      {user.role === "admin" ? "Make User" : "Make Admin"}
                    </button>
                    <button
                      onClick={() => handleDeleteUser(user._id)}
                      className="btn btn-delete"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ManageUsers;
