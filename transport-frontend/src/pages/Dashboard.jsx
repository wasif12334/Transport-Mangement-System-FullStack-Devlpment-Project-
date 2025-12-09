import React, { useState, useEffect } from "react";
import { FaCar, FaUser, FaRoute, FaMoneyBill } from "react-icons/fa";

export default function Dashboard() {
  const [vehiclesCount, setVehiclesCount] = useState(0);
  const [driversCount, setDriversCount] = useState(0);
  const [tripsCount, setTripsCount] = useState(0);
  const [expensesCount, setExpensesCount] = useState(0);

  useEffect(() => {
    fetch("http://localhost:5000/api/vehicles").then(res => res.json()).then(data => setVehiclesCount(Array.isArray(data) ? data.length : 0));
    fetch("http://localhost:5000/api/drivers").then(res => res.json()).then(data => setDriversCount(Array.isArray(data) ? data.length : 0));
    fetch("http://localhost:5000/api/trips").then(res => res.json()).then(data => setTripsCount(Array.isArray(data) ? data.length : 0));
    fetch("http://localhost:5000/api/expenses").then(res => res.json()).then(data => setExpensesCount(Array.isArray(data) ? data.length : 0));
  }, []);

  const cards = [
    { title: "Vehicles", count: vehiclesCount, color: "#1abc9c", icon: <FaCar size={30} /> },
    { title: "Drivers", count: driversCount, color: "#f39c12", icon: <FaUser size={30} /> },
    { title: "Trips", count: tripsCount, color: "#e74c3c", icon: <FaRoute size={30} /> },
    { title: "Expenses", count: expensesCount, color: "#3498db", icon: <FaMoneyBill size={30} /> },
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ marginBottom: "20px" }}>Dashboard</h1>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {cards.map(card => (
          <div key={card.title} style={{ backgroundColor: card.color, color: "#fff", flex: "1 1 200px", padding: "20px", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 2px 8px rgba(0,0,0,0.2)", cursor: "pointer" }}>
            <div>
              <h2 style={{ margin: 0 }}>{card.count}</h2>
              <p style={{ margin: 0 }}>{card.title}</p>
            </div>
            <div>{card.icon}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
