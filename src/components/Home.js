import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      background: "linear-gradient(135deg, #2c3e50, #3498db)",
      color: "#fff",
      fontFamily: "Arial, sans-serif"
    }}>
      <h1 style={{ marginBottom: "40px", fontSize: "2.5rem" }}>
        CiviConnect
      </h1>
      <div style={{
        display: "flex",
        gap: "20px"
      }}>
        <button
          onClick={() => navigate("/user")}
          style={{
            padding: "15px 30px",
            fontSize: "1rem",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "#27ae60",
            color: "#fff",
            transition: "0.3s"
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = "#2ecc71"}
          onMouseOut={(e) => e.target.style.backgroundColor = "#27ae60"}
        >
          User Login
        </button>
        <button
          onClick={() => navigate("/admin")}
          style={{
            padding: "15px 30px",
            fontSize: "1rem",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "#e74c3c",
            color: "#fff",
            transition: "0.3s"
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = "#c0392b"}
          onMouseOut={(e) => e.target.style.backgroundColor = "#e74c3c"}
        >
          Admin Login
        </button>
      </div>
    </div>
  );
}

export default Home;
