import React from "react";
import { FaTruck } from "react-icons/fa"; // Icons library

export default function Navbar() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "0 20px",
      height: "60px",
      backgroundColor: "#1e90ff",
      color: "#fff",
      boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <FaTruck size={40} />
        <h2 style={{ margin: 2 }}>Transport Mangement System</h2>
      </div>
     
    </div>
  );
}
