import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // ✅ Hardcoded admin check (replace with backend auth later)
    if (username === "Admin" && password === "admin@123") {
      navigate("/complaints"); // go to admin dashboard
    } else {
      alert("Invalid admin credentials");
    }
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2>Admin Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Admin Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />
          <button type="submit" style={buttonStyleRed}>Login</button>
        </form>
        <button onClick={() => navigate("/")} style={buttonStyleGray}>⬅ Back to Home</button>
      </div>
    </div>
  );
}

const containerStyle = { display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "linear-gradient(135deg, #ff9a9e, #fad0c4)" };
const cardStyle = { backgroundColor: "#fff", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.2)", width: "350px", textAlign: "center" };
const inputStyle = { width: "100%", padding: "12px", marginBottom: "15px", borderRadius: "8px", border: "1px solid #ccc" };
const buttonStyleRed = { width: "100%", padding: "12px", borderRadius: "8px", border: "none", backgroundColor: "#e74c3c", color: "#fff", fontSize: "1rem", cursor: "pointer" };
const buttonStyleGray = { width: "100%", padding: "10px", borderRadius: "8px", border: "none", backgroundColor: "#7f8c8d", color: "#fff", fontSize: "0.9rem", cursor: "pointer", marginTop: "15px" };

export default AdminLogin;
