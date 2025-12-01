import React from "react";
import { FaCar, FaUser, FaRoute, FaMoneyBill } from "react-icons/fa";

export default function Dashboard({ vehicles, drivers, trips, expenses }) {
  // Cards data
  const cards = [
    {
      title: "Vehicles",
      count: vehicles.length,
      color: "#1abc9c",
      icon: <FaCar size={30} />
    },
    {
      title: "Drivers",
      count: drivers.length,
      color: "#f39c12",
      icon: <FaUser size={30} />
    },
    {
      title: "Trips",
      count: trips.length,
      color: "#e74c3c",
      icon: <FaRoute size={30} />
    },
    {
      title: "Expenses",
      count: expenses.length,
      color: "#3498db",
      icon: <FaMoneyBill size={30} />
    }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>
      <div style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        marginTop: "20px"
      }}>
        {cards.map(card => (
          <div key={card.title} style={{
            backgroundColor: card.color,
            color: "#fff",
            flex: "1 1 200px",
            padding: "20px",
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
          }}>
            <div>
              <h2 style={{ margin: 0}}>{card.count}</h2>
              <p>{card.title}</p>
            </div>
            <div>{card.icon}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
