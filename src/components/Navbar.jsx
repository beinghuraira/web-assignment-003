import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        <span className="brand-icon">⬡</span> ItemVault
      </NavLink>
      <div className="navbar-links">
        <NavLink to="/"       end   className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
        <NavLink to="/items"        className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>All Items</NavLink>
        <NavLink to="/create"       className={({ isActive }) => isActive ? "nav-link active btn-create" : "nav-link btn-create"}>+ Create</NavLink>
      </div>
    </nav>
  );
}
