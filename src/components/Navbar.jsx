export default function Navbar({ setPage, cartCount }) {
  return (
    <nav className="navbar">
      {/* LOGO */}
      <h2 className="logo" onClick={() => setPage("home")}>
        🛒 LocalCart
      </h2>

      {/* MENU */}
      <ul className="menu">
        <li onClick={() => setPage("home")}>Home</li>
        <li onClick={() => setPage("categories")}>Categories</li>
        {/* ❌ Orders removed */}
      </ul>

      {/* RIGHT SIDE */}
      <div className="right">
        <button onClick={() => setPage("cart")}>
          Cart ({cartCount})
        </button>

        <button onClick={() => setPage("profile")}>
          Profile
        </button>

        <button onClick={() => setPage("login")}>
          Logout
        </button>
      </div>
    </nav>
  );
}
