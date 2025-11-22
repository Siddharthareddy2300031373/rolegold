// src/pages/Register.jsx
import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { register } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState(null);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await register(username, email, password);
      setMsg("Registration successful. Please login.");
      setTimeout(() => navigate("/login"), 1200);
    } catch (e) {
      setMsg(e?.response?.data || "Registration failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Register</h2>
      {msg && <div>{msg}</div>}
      <form onSubmit={submit}>
        <div><input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required /></div>
        <div style={{ marginTop: 8 }}><input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
        <div style={{ marginTop: 8 }}><input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
        <div style={{ marginTop: 12 }}><button type="submit">Register</button></div>
      </form>
    </div>
  );
}
