import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav style={{ 
      padding: "10px", 
      background: "#f1f1f1", 
      marginBottom: "20px" 
    }}>
      <Link to="/" style={{ marginRight: "15px" }}>Register</Link>
      <Link to="/login" style={{ marginRight: "15px" }}>Login</Link>

      {token && (
        <>
          <Link to="/profile" style={{ marginRight: "15px" }}>Profile</Link>
          <button onClick={handleLogout}>Logout</button>
        </>
      )}
    </nav>
  );
}

export default Navbar;
