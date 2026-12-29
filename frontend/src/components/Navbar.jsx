import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">
        Campus Lost & Found
      </NavLink>
      <div className="nav-links">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/report">Report Item</NavLink>
        <NavLink to="/browse">Browse Items</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
