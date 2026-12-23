export default function Navbar({ cartCount, onNavigate, currentUser, onAuth, onLogout }) {
  return (
    <nav className="navbar">
      <button className="brand" onClick={() => onNavigate("home")} aria-label="FoodieHub home">
        <span>🍽️</span> FoodieHub
      </button>
      <div className="nav-links">
        <button onClick={() => onNavigate("home")}>Home</button>
        <button onClick={() => onNavigate("menu")}>Menu</button>
        <button onClick={() => onNavigate("about")}>About</button>
        <button onClick={() => onNavigate("contact")}>Contact</button>
        {currentUser ? (
          <>
            <span className="user-name">Hi, {currentUser.name.split(" ")[0]}</span>
            <button className="auth-nav-button" onClick={onLogout}>Sign out</button>
          </>
        ) : (
          <>
            <button className="auth-nav-button" onClick={() => onAuth("login")}>Sign in</button>
            <button className="auth-nav-button register" onClick={() => onAuth("register")}>Register</button>
          </>
        )}
        <button className="cart-nav" onClick={() => onNavigate("cart")}>🛒 Cart <span className="count">{cartCount}</span></button>
      </div>
    </nav>
  );
}
