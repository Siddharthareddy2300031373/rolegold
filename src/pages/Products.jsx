// src/pages/Products.jsx
import React, { useEffect, useState } from "react";
import { fetchProducts } from "../api/productApi";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleBuy = (productId) => {
    // navigate to order flow or call order API
    alert("Buy clicked for product id: " + productId);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Gold Packages</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
        {products.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ddd", padding: 12, borderRadius: 6 }}>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p><strong>Price:</strong> ₹{p.price}</p>
            <button onClick={() => handleBuy(p.id)}>Buy</button>
          </div>
        ))}
      </div>
    </div>
  );
}
