// src/api/authApi.js
import api from "./api";

export const loginApi = async (username, password) => {
  const res = await api.post("/auth/login", { username, password });
  return res.data; // expect { token, username, role } or similar
};

export const registerApi = async (username, email, password) => {
  const res = await api.post("/auth/register", { username, email, password });
  return res.data;
};
