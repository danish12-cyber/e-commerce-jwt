import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <motion.nav
      className="navbar navbar-expand-lg navbar-dark px-4"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Link className="navbar-brand fs-4" to="/">
        <i className="bi bi-shop-window me-2"></i>E-Shop
      </Link>
      <div className="ms-auto">
        {isLoggedIn ? (
          <button className="logout-btn" onClick={handleLogout}>
            <i className="bi bi-box-arrow-right me-1"></i>Logout
          </button>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline-light mx-2">
              <i className="bi bi-box-arrow-in-right me-1"></i>Login
            </Link>
            <Link to="/register" className="btn btn-light">
              <i className="bi bi-person-plus me-1"></i>Register
            </Link>
          </>
        )}
      </div>
    </motion.nav>
  );
}

export default Navbar;
