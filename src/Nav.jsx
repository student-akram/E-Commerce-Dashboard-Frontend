import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./App.css";

function Nav() {
  const auth = localStorage.getItem("user");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/signup");
  };

  return (
    <nav className="navbar">
      {/* Brand: logo + text together */}
      <div className="nav-brand">
        <img
          alt="logo"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIcTa7JnwY25hw1FXUF8-Zgh9N1JWnwPfBaA&s"
          className="logo-img"
        />
        <h2 className="brand-text">E-Dashboard</h2>
      </div>

      {/* Links */}
      <ul className="nav-links">
        {auth ? (
          <>
            <li><Link to="/">Products</Link></li>
            <li><Link to="/add">Add Product</Link></li>
            
            
            <li><Link className="logout" onClick={logout} to="/signup">Logout</Link></li>
          </>
        ) : (
          <>
            <li><Link to="/signup">Signup</Link></li>
            <li><Link to="/login">Login</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Nav;
