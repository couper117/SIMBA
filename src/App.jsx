import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import UserList from "./components/UserList";
import Login from "./components/Login";
import Register from "./components/Register";
import AddProduct from "./components/AddProduct";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
// Remove or comment out the local import: 
// import { PRODUCTS } from "./data/products"; 
import "./App.css";

export default function App() {
  const [query, setQuery] = useState("");
  const [view, setView] = useState("shop");
  
  // --- Step 15: API States ---
  const [products, setProducts] = useState([]); // Products now come from API
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Auth state
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("simba-user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(localStorage.getItem("simba-token"));

  // Cart state
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("simba-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // --- Step 15: Fetch Products from API ---
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Replace with your actual MockAPI URL
        const response = await fetch("https://6a016ed136fb6ad04de0ebaf.mockapi.io/product/v1/products");
        
        if (!response.ok) throw new Error("Failed to fetch products.");
        
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Persist Cart
  useEffect(() => {
    localStorage.setItem("simba-cart", JSON.stringify(cart));
  }, [cart]);

  const handleLoginSuccess = (userData, userToken) => {
    setUser(userData);
    setToken(userToken);
    localStorage.setItem("simba-user", JSON.stringify(userData));
    localStorage.setItem("simba-token", userToken);
    setView("shop");
  };

  const handleLogout = () => {
    localStorage.removeItem("simba-token");
    localStorage.removeItem("simba-user");
    setUser(null);
    setToken(null);
    setView("shop");
  };

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  const handleRemoveFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  // --- Filter the products fetched from the API ---
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <Header cartCount={cart.length} onCartClick={() => setView("cart")} />
      <main className="container">
        <div className="nav-buttons" style={{ display: 'flex', gap: '10px', margin: '20px 0', flexWrap: 'wrap' }}>
          <button className="nav-btn" onClick={() => setView("shop")}>Shop</button>
          
          {user ? (
            <>
              {user.role === 'admin' && (
                <>
                  <button className="nav-btn" onClick={() => setView("users")}>Users</button>
                  <button className="nav-btn" onClick={() => setView("add-product")}>+ Add Product</button>
                </>
              )}
              <button className="nav-btn logout" onClick={handleLogout}>Logout ({user.name})</button>
            </>
          ) : (
            <>
              <button className="nav-btn" onClick={() => setView("login")}>Login</button>
              <button className="nav-btn" onClick={() => setView("register")}>Register</button>
            </>
          )}
          
          <button className="nav-btn" onClick={() => setView("cart")}>Cart ({cart.length})</button>
        </div>

        {view === "cart" && <Cart cartItems={cart} onRemove={handleRemoveFromCart} />}
        {view === "users" && <UserList token={token} />}
        {view === "login" && <Login onLoginSuccess={handleLoginSuccess} />}
        {view === "register" && <Register onRegisterSuccess={handleLoginSuccess} />}
        {view === "add-product" && <AddProduct token={token} />}

        {view === "shop" && (
          <>
            <Hero />
            <SearchBar value={query} onChange={setQuery} />
            
            {/* Display Loading/Error or the Product List */}
            {loading && <div className="loader">⏳ Loading items from the Simba warehouse...</div>}
            {error && <div className="error-message">⚠️ {error}</div>}
            
            {!loading && !error && (
              <ProductList
                 products={filteredProducts}
                 onAddToCart={handleAddToCart}
                 onClearSearch={() => setQuery("")}
              />
            )}
          </>
        )}
      </main>
      <Footer />
    </>
  );
}