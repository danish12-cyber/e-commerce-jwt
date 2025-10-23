import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Dashboard() {
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    if (!token) navigate("/login");
    else setUser(JSON.parse(userData));
  }, [navigate]);

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "90vh" }}>
      <motion.div
        className="dashboard-card text-center col-md-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <i className="bi bi-person-circle dashboard-icon mb-3"></i>
        <h3 className="mb-2">Welcome, {user.name} 🎉</h3>
        <p className="text-muted">Email: {user.email}</p>
        <hr />
        <p className="lead">You are now logged in to the E-Shop dashboard.</p>
      </motion.div>
    </div>
  );
}

export default Dashboard;
