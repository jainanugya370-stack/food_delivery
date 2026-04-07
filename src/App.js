import React, { useState } from 'react';
import './App.css';
import { Button, Card, Collapse, Container, Row, Col } from 'react-bootstrap';

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const toggleCart = () => {
    alert("Cart toggled!");
  };

  // ✅ Move restaurants array here, outside of return
  const restaurants = [
    {
      id: 1,
      name: "Mario's Italian Kitchen",
      cuisine: "Italian",
      rating: 4.8,
      deliveryTime: "25-35 min",
      deliveryFee: 2.99,
      image: "🍝",
      menu: [
        { id: 1, name: "Margherita Pizza", price: 12.99, description: "Fresh tomatoes, mozzarella, basil", image: "🍕" },
        { id: 2, name: "Chicken Alfredo", price: 15.99, description: "Creamy alfredo sauce with grilled chicken", image: "🍝" },
        { id: 3, name: "Caesar Salad", price: 8.99, description: "Crispy romaine, parmesan, croutons", image: "🥗" },
        { id: 4, name: "Tiramisu", price: 6.99, description: "Classic Italian dessert", image: "🍰" }
      ]
    },
    {
      id: 2,
      name: "Dragon Wok",
      cuisine: "Chinese",
      rating: 4.6,
      deliveryTime: "20-30 min",
      deliveryFee: 1.99,
      image: "🥡",
      menu: [
        { id: 5, name: "Kung Pao Chicken", price: 13.99, description: "Spicy chicken with peanuts and vegetables", image: "🍗" },
        { id: 6, name: "Beef Lo Mein", price: 14.99, description: "Soft noodles with tender beef", image: "🍜" },
        { id: 7, name: "Sweet & Sour Pork", price: 12.99, description: "Crispy pork with pineapple", image: "🍖" },
        { id: 8, name: "Spring Rolls", price: 7.99, description: "Fresh vegetables wrapped in rice paper", image: "🌯" }
      ]
    },
    {
      id: 3,
      name: "Taco Fiesta",
      cuisine: "Mexican",
      rating: 4.7,
      deliveryTime: "15-25 min",
      deliveryFee: 2.49,
      image: "🌮",
      menu: [
        { id: 9, name: "Carnitas Tacos", price: 10.99, description: "Slow-cooked pork with onions and cilantro", image: "🌮" },
        { id: 10, name: "Chicken Burrito Bowl", price: 11.99, description: "Rice, beans, chicken, salsa, guac", image: "🥙" },
        { id: 11, name: "Nachos Supreme", price: 9.99, description: "Loaded with cheese, meat, and toppings", image: "🧀" },
        { id: 12, name: "Churros", price: 5.99, description: "Crispy cinnamon sugar pastries", image: "🍩" }
      ]
    }
  ];

  return (
    <div className="App">
      <header className="header">
        <div className="header-content">
          <div className="logo"><h1>FoodieExpress</h1></div>
          <button className="cart-btn" onClick={toggleCart}>
            🛒 Cart
            <span className="cart-count" id="cartcount"> 0 </span>
          </button>
        </div>
      </header>

      <main className="main-content">
        <section className="hero">
          <h1>Delicious Food, Delivered Fast</h1>
          <p>Order from your favourite restaurants and get it delivered to your doorsteps</p>
        </section>

        <section className="categories">
          <form className='search-bar' onSubmit={e => e.preventDefault()}>
            <input
              type="text"
              name="query"
              placeholder="Search restaurants and cuisines..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </form>
          <h2 className="section-title">Browse Restaurants</h2>
        </section>
      </main>
    </div>
  );
};

export default App;
