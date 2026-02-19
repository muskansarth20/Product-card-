import React from "react";
import "./App.css";

function ProductCard({ name, price, description, image }) {
  return (
    <div className="card">
      <img src={image} alt={name} className="product-img" />
      <h2>{name}</h2>
      <p className="price">Price: ₹{price}</p>
      <p>{description}</p>
      <button>Add to Cart</button>
    </div>
  );
}

function App() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      description: "High performance laptop",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400"
    },
    {
      id: 2,
      name: "Smartphone",
      price: 20000,
      description: "Latest 5G smartphone",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
    },
    {
      id: 3,
      name: "Headphones",
      price: 3000,
      description: "Noise cancelling headphones",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
      id: 4,
      name: "Smart Watch",
      price: 7000,
      description: "Fitness tracking smartwatch",
      image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=400"
    },
    {
      id: 5,
      name: "Keyboard",
      price: 1500,
      description: "Mechanical RGB keyboard",
      image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400"
    },
    {
      id: 6,
      name: "Mouse",
      price: 800,
      description: "Ergonomic gaming mouse",
      image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400"
    },
    {
      id: 7,
      name: "Tablet",
      price: 15000,
      description: "10-inch Android tablet",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400"
    },
    {
      id: 8,
      name: "Speaker",
      price: 2500,
      description: "Bluetooth portable speaker",
      image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=400"
    },
    {
      id: 9,
      name: "Camera",
      price: 40000,
      description: "DSLR camera",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400"
    },
    {
      id: 10,
      name: "Monitor",
      price: 12000,
      description: "24-inch LED monitor",
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400"
    },
    {
      id: 11,
      name: "Printer",
      price: 9000,
      description: "All-in-one color printer",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=400"
    },
    {
      id: 12,
      name: "Gaming Console",
      price: 45000,
      description: "Next-gen gaming console",
      image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400"
    }
  ];

  return (
    <div className="container">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          description={product.description}
          image={product.image}
        />
      ))}
    </div>
  );
}

export default App;
