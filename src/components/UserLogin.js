import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // ✅ Simple check (you can replace with backend auth later)
    if (username && password) {
      navigate("/complaint-form"); // go to user complaint form
    } else {
      alert("Please enter username and password");
    }
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2>User Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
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
          <button type="submit" style={buttonStyleGreen}>Login</button>
        </form>
        <button onClick={() => navigate("/")} style={buttonStyleGray}>⬅ Back to Home</button>
      </div>
    </div>
  );
}

const containerStyle = { display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "linear-gradient(135deg, #74ebd5, #ACB6E5)" };
const cardStyle = { backgroundColor: "#fff", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.2)", width: "350px", textAlign: "center" };
const inputStyle = { width: "100%", padding: "12px", marginBottom: "15px", borderRadius: "8px", border: "1px solid #ccc" };
const buttonStyleGreen = { width: "100%", padding: "12px", borderRadius: "8px", border: "none", backgroundColor: "#27ae60", color: "#fff", fontSize: "1rem", cursor: "pointer" };
const buttonStyleGray = { width: "100%", padding: "10px", borderRadius: "8px", border: "none", backgroundColor: "#7f8c8d", color: "#fff", fontSize: "0.9rem", cursor: "pointer", marginTop: "15px" };

export default UserLogin;
