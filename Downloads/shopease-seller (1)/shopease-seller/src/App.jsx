import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import SellerDashboard from "./seller/SellerDashboard";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);
  const [showCart, setShowCart] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [user, setUser] = useState(null);
  const [account, setAccount] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginMessage, setLoginMessage] = useState("");
  const [view, setView] = useState("store"); // "store" | "dashboard" | "graphs" | "orders" ...

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const filtered = products.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase()) &&
    (category === "all" || item.category === category)
  );

  const totalPages = Math.ceil(filtered.length / 6);
  const start = (page - 1) * 6;
  const showProducts = filtered.slice(start, start + 6);

  function handleLogin(event) {
    event.preventDefault();

    if (isSignup) {
      if (name === "" || email === "" || password === "") {
        setLoginMessage("Please fill all the fields.");
        return;
      }

      setAccount({ name, email, password });
      setUser({ name, email });
      setView("dashboard");
      setLoginMessage("");
      setShowLogin(false);
      setName("");
      setEmail("");
      setPassword("");
    } else {
      if (account && email === account.email && password === account.password) {
        setUser({ name: account.name, email: account.email });
        setView("dashboard");
        setLoginMessage("");
        setShowLogin(false);
        setEmail("");
        setPassword("");
      } else {
        setLoginMessage("Account not found. Please sign up first or check your details.");
      }
    }
  }

  function logout() {
    setUser(null);
    setView("store");
  }

  function navigate(target) {
    if (target !== "store" && !user) {
      setIsSignup(false);
      setShowLogin(true);
      return;
    }
    setView(target);
  }

  function addToCart(item) {
    setCart([...cart, item]);
  }

  function removeFromCart(index) {
    setCart(cart.filter((item, i) => i !== index));
  }

  const cartTotal = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div>
      <Navbar
        cart={cart}
        onCartClick={() => setShowCart(!showCart)}
        user={user}
        view={view}
        onNavigate={navigate}
        onLoginClick={() => { setIsSignup(false); setLoginMessage(""); setShowLogin(true); }}
        onSignupClick={() => { setIsSignup(true); setLoginMessage(""); setShowLogin(true); }}
        onLogout={logout}
      />

      {showLogin && (
        <div className="login-overlay">
          <div className="login-box">
            <button className="login-close" onClick={() => setShowLogin(false)}>×</button>
            <h2>{isSignup ? "Create Account" : "Login"}</h2>
            <p>{isSignup ? "Sign up to get started with ShopEase." : "Welcome back to ShopEase."}</p>

            <form onSubmit={handleLogin}>
              {isSignup && (
                <input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              )}
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              {loginMessage && <p className="login-message">{loginMessage}</p>}
              <button className="login-submit" type="submit">{isSignup ? "Sign Up" : "Login"}</button>
            </form>

            <p className="login-switch">
              {isSignup ? "Already have an account?" : "New to ShopEase?"}
              <button onClick={() => { setIsSignup(!isSignup); setLoginMessage(""); }}>
                {isSignup ? "Login" : "Sign Up"}
              </button>
            </p>
          </div>
        </div>
      )}

      {showCart && (
        <div className="cart-box">
          <h2>Your Cart</h2>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              {cart.map((item, index) => (
                <div className="cart-item" key={`${item.id}-${index}`}>
                  <img src={item.image} alt={item.title} />
                  <div className="cart-item-details">
                    <h4>{item.title}</h4>
                    <p>${item.price}</p>
                  </div>
                  <button className="remove-button" onClick={() => removeFromCart(index)}>Remove</button>
                </div>
              ))}
              <h3>Total: ${cartTotal.toFixed(2)}</h3>
            </>
          )}
          <button onClick={() => setShowCart(false)}>Close Cart</button>
        </div>
      )}

      {view !== "store" && user ? (
        <SellerDashboard
          user={user}
          page={view}
          setPage={setView}
          onBackToStore={() => setView("store")}
          onLogout={logout}
        />
      ) : (
        <>
      <div className="hero">
        <h1>Discover Your Style</h1>
        <p>Find the best products at amazing prices.</p>
        <a href="#products">Shop Now</a>
      </div>

      <h1 className="heading" id="products">Our Products</h1>

      <div className="filters">
        <input
          placeholder="Search products..."
          value={search}
          onChange={e => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <select
          value={category}
          onChange={e => {
            setCategory(e.target.value);
            setPage(1);
          }}
        >
          <option value="all">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="jewelery">Jewellery</option>
          <option value="men's clothing">Men's Clothing</option>
          <option value="women's clothing">Women's Clothing</option>
        </select>
      </div>

      {products.length === 0 ? (
        <p className="message">Loading products...</p>
      ) : (
        <ProductList products={showProducts} addToCart={addToCart} />
      )}

      {products.length > 0 && showProducts.length === 0 && (
        <p className="message">No products found!</p>
      )}

      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Previous
        </button>
        <span>{page} / {totalPages || 1}</span>
        <button
          disabled={page === totalPages || totalPages === 0}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>

        </>
      )}

      <footer>
        <h2>ShopEase.</h2>
        <p>© 2026 All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
