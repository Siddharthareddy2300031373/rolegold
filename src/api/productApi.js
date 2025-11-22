// src/api/productApi.js
import api from "./api";

export const fetchProducts = async () => {
  const res = await api.get("/products");
  return res.data;
};

export const addProduct = async (product) => {
  const res = await api.post("/products/add", product);
  return res.data;
};
