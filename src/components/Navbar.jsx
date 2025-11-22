// src/components/Navbar.jsx
import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={{ padding: 12, borderBottom: "1px solid #ddd", marginBottom: 16 }}>
      <Link to="/" style={{ marginRight: 12 }}>RoleGold</Link>
      <Link to="/products" style={{ marginRight: 12 }}>Products</Link>
      {user && <Link to="/orders" style={{ marginRight: 12 }}>Orders</Link>}
      {user?.role && (user.role === "ROLE_ADMIN" || user.role === "ADMIN") && (
        <Link to="/admin/dashboard" style={{ marginRight: 12 }}>Admin</Link>
      )}
      <div style={{ float: "right" }}>
        {user ? (
          <>
            <span style={{ marginRight: 8 }}>Hi, {user.username}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ marginRight: 8 }}>Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
