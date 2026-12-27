import { NavLink } from "react-router";
import { useCart } from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";
import { useInstallPrompt } from "../hooks/useInstallPrompt.js";

function Header() {
  const { count } = useCart();
  const { user, role, logout } = useAuth();
  const { canInstall, install } = useInstallPrompt();

  return (
    <header className="header">
      <h1 className="logo">CampusEats</h1>

      <nav className="nav">
        {canInstall && (
          <button type="button" className="link install-btn" onClick={install}>
            Install app
          </button>
        )}
        <NavLink to="/" end className="link">
          Vendors
        </NavLink>

        <NavLink to="/cart" className="link cart">
          Cart <span className="badge">{count}</span>
        </NavLink>

        <NavLink to="/orders" className="link">
          Orders
        </NavLink>

        {user && role === "vendor" && (
          <NavLink to="/dashboard" className="link">
            Dashboard
          </NavLink>
        )}

        {user && role === "admin" && (
          <NavLink to="/admin" className="link">
            Admin
          </NavLink>
        )}

        {user && role === "student" && (
          <NavLink to="/become-vendor" className="link">
            Sell food
          </NavLink>
        )}

        {user ? (
          <>
            <span className="user-name">
              Hi, {user.displayName || user.email}
              {role && ` (${role})`}
            </span>

            <button className="link" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="link">
              Login
            </NavLink>

            <NavLink to="/register" className="link">
              Register
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
