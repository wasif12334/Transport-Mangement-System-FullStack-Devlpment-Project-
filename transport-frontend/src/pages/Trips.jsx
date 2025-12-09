import { useState, useEffect } from "react";
import Table from "../components/Table";

export default function Trips() {
  const [trips, setTrips] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [form, setForm] = useState({ vehicle_id: "", driver_id: "", origin: "", destination: "", distance_km: "", income: "", date: "" });

  useEffect(() => {
    fetchVehicles();
    fetchDrivers();
  }, []);

  useEffect(() => {
    if (vehicles.length && drivers.length) fetchTrips();
  }, [vehicles, drivers]);

  const fetchTrips = () => {
    fetch("http://localhost:5000/api/trips")
      .then(res => res.json())
      .then(data => setTrips(Array.isArray(data) ? data : []))
      .catch(console.error);
  };

  const fetchVehicles = () => {
    fetch("http://localhost:5000/api/vehicles")
      .then(res => res.json())
      .then(data => setVehicles(Array.isArray(data) ? data : []))
      .catch(console.error);
  };

  const fetchDrivers = () => {
    fetch("http://localhost:5000/api/drivers")
      .then(res => res.json())
      .then(data => setDrivers(Array.isArray(data) ? data : []))
      .catch(console.error);
  };

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = () => {
    fetch("http://localhost:5000/api/trips", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).then(() => {
      setForm({ vehicle_id: "", driver_id: "", origin: "", destination: "", distance_km: "", income: "", date: "" });
      fetchTrips();
    });
  };

  const handleUpdate = (id, updatedData) => {
    fetch(`http://localhost:5000/api/trips/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    }).then(fetchTrips);
  };

  const handleDelete = id => {
    fetch(`http://localhost:5000/api/trips/${id}`, { method: "DELETE" })
      .then(fetchTrips);
  };

  const tripsWithNames = trips.map(t => {
    const vehicle = vehicles.find(v => v.id === t.vehicle_id);
    const driver = drivers.find(d => d.id === t.driver_id);
    return {
      ...t,
      vehicle_number: vehicle ? vehicle.vehicle_number : "",
      driver_name: driver ? driver.name : "",
      actions: (
        <div style={{ display: "flex", gap: "5px" }}>
          <button onClick={() => handleUpdate(t.id, t)} style={{ background: "green", color: "#fff" }}>Edit</button>
          <button onClick={() => handleDelete(t.id)} style={{ background: "red", color: "#fff" }}>Delete</button>
        </div>
      )
    };
  });

  const columns = [
    { header: "ID", key: "id" },
    { header: "Vehicle", key: "vehicle_number" },
    { header: "Driver", key: "driver_name" },
    { header: "Origin", key: "origin" },
    { header: "Destination", key: "destination" },
    { header: "Distance", key: "distance_km" },
    { header: "Income", key: "income" },
    { header: "Date", key: "date" },
    { header: "Actions", key: "actions" },
  ];

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Trips</h1>
      <div className="flex gap-2 mb-4 flex-wrap">
        <select name="vehicle_id" value={form.vehicle_id} onChange={handleChange} className="border p-1">
          <option value="">Select Vehicle</option>
          {vehicles.map(v => <option key={v.id} value={v.id}>{v.vehicle_number}</option>)}
        </select>
        <select name="driver_id" value={form.driver_id} onChange={handleChange} className="border p-1">
          <option value="">Select Driver</option>
          {drivers.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
        <input placeholder="Origin" name="origin" value={form.origin} onChange={handleChange} className="border p-1" />
        <input placeholder="Destination" name="destination" value={form.destination} onChange={handleChange} className="border p-1" />
        <input placeholder="Distance" name="distance_km" value={form.distance_km} onChange={handleChange} className="border p-1" />
        <input placeholder="Income" name="income" value={form.income} onChange={handleChange} className="border p-1" />
        <input type="date" name="date" value={form.date} onChange={handleChange} className="border p-1" />
        <button onClick={handleAdd} className="bg-blue-500 text-white px-2 py-1">Add Trip</button>
      </div>

      <Table columns={columns} data={tripsWithNames} />
    </div>
  );
}
