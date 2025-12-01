import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaCar, FaUser, FaRoute, FaMoneyBill } from "react-icons/fa";

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { name: "Dashboard", path: "/", icon: <FaHome /> },
    { name: "Vehicles", path: "/vehicles", icon: <FaCar /> },
    { name: "Drivers", path: "/drivers", icon: <FaUser /> },
    { name: "Trips", path: "/trips", icon: <FaRoute /> },
    { name: "Expenses", path: "/expenses", icon: <FaMoneyBill /> },
  ];

  return (
    <div style={{
      width: "220px",
      background: "#34495e",
      color: "#fff",
      height: "calc(100vh - 60px)",
      paddingTop: "20px",
      position: "fixed",
      top: "60px"
    }}>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {links.map(link => (
          <li key={link.name} style={{
            padding: "12px 20px",
            background: location.pathname === link.path ? "#1e90ff" : "transparent",
            marginBottom: "5px",
            borderRadius: "5px"
          }}>
            <Link style={{ color: "#fff", textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}
                  to={link.path}>
              {link.icon} {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
