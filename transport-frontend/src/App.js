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