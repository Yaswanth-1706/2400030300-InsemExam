import React, { useState } from "react";
import "./App.css";

function App() {
  const products = [
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Pen", price: 10, category: "Stationery" },
    { name: "Laptop", price: 50000, category: "Electronics" },
    { name: "Headphones", price: 2000, category: "Electronics" },
    { name: "Bag", price: 800, category: "Bags" },
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Stationery", "Bags", "Electronics"];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="container">
      <h2>Product List with Category Filter</h2>

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <ul>
        {filteredProducts.map((product, index) => (
          <li key={index}>
            <strong>{product.name}</strong> — ₹{product.price} (
            {product.category})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
