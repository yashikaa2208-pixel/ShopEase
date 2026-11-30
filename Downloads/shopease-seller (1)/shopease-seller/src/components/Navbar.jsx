function Navbar({ cart, onCartClick, user, onLoginClick, onSignupClick, onLogout, view, onNavigate }) {
  return (
    <nav className="navbar">
      <h2 className="nav-brand" onClick={() => onNavigate("store")}>ShopEase.</h2>
      <div className="nav-right">
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate("store"); }}>Home</a>
        <a href="#products" onClick={() => onNavigate("store")}>Products</a>
        {user && (
          <>
            <a href="#" className={view === "dashboard" ? "nav-active" : ""} onClick={(e) => { e.preventDefault(); onNavigate("dashboard"); }}>Seller Dashboard</a>
          </>
        )}
        <button className="nav-cart" onClick={onCartClick}>Cart ({cart.length})</button>
        {user ? (
          <>
            <span className="welcome-user">Hi, {user.name}</span>
            <button className="nav-login" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <button className="nav-login" onClick={onLoginClick}>Login</button>
            <button className="nav-signup" onClick={onSignupClick}>Sign Up</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;