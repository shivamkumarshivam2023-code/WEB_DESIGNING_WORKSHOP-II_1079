import React from "react";
import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      title: "Wireless Headphones",
      price: "₹1,999",
      image: "https://via.placeholder.com/200"
    },
    {
      id: 2,
      title: "Smart Watch",
      price: "₹2,499",
      image: "https://via.placeholder.com/200"
    },
    {
      id: 3,
      title: "Laptop",
      price: "₹49,999",
      image: "https://via.placeholder.com/200"
    },
    {
      id: 4,
      title: "Mobile Phone",
      price: "₹15,999",
      image: "https://via.placeholder.com/200"
    }
  ];

  return (
    <div>
      <nav className="navbar">
        <div className="logo">amazon</div>

        <div className="search">
          <input type="text" placeholder="Search Amazon" />
          <button>Search</button>
        </div>

        <div className="nav-links">
          <span>Account</span>
          <span>Orders</span>
          <span>Cart 🛒</span>
        </div>
      </nav>

      <div className="hero">
        <h1>Welcome to Amazon Clone</h1>
      </div>

      <div className="products">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p>{product.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;