// src/context/AuthContext.jsx

import React, { createContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import { loginApi, registerApi } from "../api/authApi";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  // Decode token when token changes
  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);

      try {
        const decoded = jwtDecode(token);
        const userObj = {
          username: decoded.sub || decoded.username,
          role: decoded.role || decoded.roles || null,
        };

        setUser(userObj);
        localStorage.setItem("user", JSON.stringify(userObj));
      } catch (err) {
        console.error("Token decode error:", err);
        setUser(null);
      }
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  }, [token]);

  // Login function
  const login = async (username, password) => {
    const data = await loginApi(username, password);

    if (data.token) {
      setToken(data.token);
      return { success: true };
    } else {
      return { success: false, message: data };
    }
  };

  // Register function
  const register = async (username, email, password) => {
    return await registerApi(username, email, password);
  };

  // Logout function
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};
