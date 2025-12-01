import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Vehicles from "./pages/Vehicles";
import Drivers from "./pages/Drivers";
import Trips from "./pages/Trips";
import Expenses from "./pages/Expenses";

function App() {
  // Initialize all arrays to prevent undefined errors
  const [vehicles, setVehicles] = useState([
    { id: 1, numberPlate: "ABC-123", model: "Toyota Hiace", capacity: 14 },
    { id: 2, numberPlate: "XYZ-456", model: "Suzuki Van", capacity: 7 }
  ]);

  const [drivers, setDrivers] = useState([
    { id: 1, name: "Ali Khan", phone: "03001234567", licenseNo: "L-123" }
  ]);

  const [trips, setTrips] = useState([
    { id: 1, vehicle: "ABC-123", driver: "Ali Khan", date: "2025-12-01", route: "City A to City B" }
  ]);

  const [expenses, setExpenses] = useState([
    { id: 1, title: "Fuel", amount: 5000, date: "2025-12-01" }
  ]);

  return (
    <Router>
      <Navbar />
      <div style={{ display: "flex", marginTop: "60px" }}>
        <Sidebar />
        <div style={{ flex: 1, padding: "20px", marginLeft: "220px" }}>
          <Routes>
            <Route 
              path="/" 
              element={
                <Dashboard 
                  vehicles={vehicles} 
                  drivers={drivers} 
                  trips={trips} 
                  expenses={expenses} 
                />
              } 
            />
            <Route 
              path="/vehicles" 
              element={<Vehicles vehicles={vehicles} setVehicles={setVehicles} />} 
            />
            <Route 
              path="/drivers" 
              element={<Drivers drivers={drivers} setDrivers={setDrivers} />} 
            />
            <Route 
              path="/trips" 
              element={<Trips trips={trips} setTrips={setTrips} />} 
            />
            <Route 
              path="/expenses" 
              element={<Expenses expenses={expenses} setExpenses={setExpenses} />} 
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
