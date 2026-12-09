
import React, { useState } from "react";
import "./App.css";

const products = [
  { id: 1, name: "Apple", category: "Fruits", price: 120, unit: "kg", emoji: "🍎" },
  { id: 2, name: "Banana", category: "Fruits", price: 50, unit: "dozen", emoji: "🍌" },
  { id: 3, name: "Orange", category: "Fruits", price: 80, unit: "kg", emoji: "🍊" },
  { id: 4, name: "Tomato", category: "Vegetables", price: 40, unit: "kg", emoji: "🍅" },
  { id: 5, name: "Potato", category: "Vegetables", price: 35, unit: "kg", emoji: "🥔" },
  { id: 6, name: "Carrot", category: "Vegetables", price: 60, unit: "kg", emoji: "🥕" },
  { id: 7, name: "Milk", category: "Dairy", price: 30, unit: "500 ml", emoji: "🥛" },
  { id: 8, name: "Cheese", category: "Dairy", price: 150, unit: "pack", emoji: "🧀" },
  { id: 9, name: "Butter", category: "Dairy", price: 55, unit: "pack", emoji: "🧈" },
  { id: 10, name: "Rice", category: "Groceries", price: 65, unit: "kg", emoji: "🍚" },
  { id: 11, name: "Wheat Flour", category: "Groceries", price: 45, unit: "kg", emoji: "🌾" },
  { id: 12, name: "Cooking Oil", category: "Groceries", price: 140, unit: "litre", emoji: "🫗" }
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const categories = ["All", "Fruits", "Vegetables", "Dairy", "Groceries"];

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || product.category === category)
  );

  const addToCart = (product) => {
    setCart((oldCart) => {
      const existing = oldCart.find((item) => item.id === product.id);

      if (existing) {
        return oldCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...oldCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, amount) => {
    setCart((oldCart) =>
      oldCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="app">
      <header className="header">
        <h1>🥬 FreshMart</h1>
        <p>Fresh groceries delivered to your home</p>
        <div className="cart-count">🛒 Cart: {cart.reduce((s, i) => s + i.quantity, 0)}</div>
      </header>

      <section className="hero">
        <h2>Fresh Products, Fresh Life!</h2>
        <p>Shop your daily groceries at the best prices.</p>
      </section>

      <main className="container">
        <h2>Available Products</h2>

        <input
          className="search"
          type="text"
          placeholder="Search groceries..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">{product.emoji}</div>
              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <h3>₹{product.price} / {product.unit}</h3>
              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
          {filteredProducts.length === 0 && <p>No products found.</p>}
        </div>

        <section className="cart-section">
          <h2>🛒 Shopping Cart</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <span>{item.emoji} {item.name}</span>
                <span>₹{item.price * item.quantity}</span>
                <div className="quantity">
                  <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                </div>
              </div>
            ))
          )}

          <h2 className="total">Total Amount: ₹{total}</h2>
          <button
            className="checkout"
            disabled={cart.length === 0}
            onClick={() => {
              alert(`Order placed successfully! Total: ₹${total}`);
              setCart([]);
            }}
          >
            Place Order
          </button>
        </section>
      </main>

      <footer>
        <p>© 2026 FreshMart | Online Grocery Retail Store</p>
      </footer>
    </div>
  );
}

export default App;
