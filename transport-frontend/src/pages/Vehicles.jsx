import { useState, useEffect } from "react";
import Table from "../components/Table";

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [form, setForm] = useState({ vehicle_number: "", model: "", capacity: "", driver_id: "" });

  useEffect(() => {
    fetchVehicles();
    fetchDrivers();
  }, []);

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
    fetch("http://localhost:5000/api/vehicles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).then(() => {
      setForm({ vehicle_number: "", model: "", capacity: "", driver_id: "" });
      fetchVehicles();
    });
  };

  const handleUpdate = (id, updatedData) => {
    fetch(`http://localhost:5000/api/vehicles/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    }).then(fetchVehicles);
  };

  const handleDelete = id => {
    fetch(`http://localhost:5000/api/vehicles/${id}`, { method: "DELETE" })
      .then(fetchVehicles);
  };

  const vehiclesWithDriver = vehicles.map(v => {
    const driver = drivers.find(d => d.id === v.driver_id);
    return { ...v, driver_name: driver ? driver.name : "" };
  });

  const columns = [
    { header: "ID", key: "id" },
    { header: "Vehicle Number", key: "vehicle_number" },
    { header: "Model", key: "model" },
    { header: "Capacity", key: "capacity" },
    { header: "Driver", key: "driver_name" },
    { header: "Actions", key: "actions" },
  ];

  const data = vehiclesWithDriver.map(v => ({
    ...v,
    actions: (
      <div style={{ display: "flex", gap: "5px" }}>
        <button onClick={() => handleUpdate(v.id, v)} style={{ background: "green", color: "#fff" }}>Edit</button>
        <button onClick={() => handleDelete(v.id)} style={{ background: "red", color: "#fff" }}>Delete</button>
      </div>
    )
  }));

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Vehicles</h1>
      <div className="flex gap-2 mb-4 flex-wrap">
        <input placeholder="Vehicle Number" name="vehicle_number" value={form.vehicle_number} onChange={handleChange} className="border p-1" />
        <input placeholder="Model" name="model" value={form.model} onChange={handleChange} className="border p-1" />
        <input placeholder="Capacity" name="capacity" value={form.capacity} onChange={handleChange} className="border p-1" />
        <select name="driver_id" value={form.driver_id} onChange={handleChange} className="border p-1">
          <option value="">Select Driver</option>
          {drivers.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
        <button onClick={handleAdd} className="bg-blue-500 text-white px-2 py-1">Add Vehicle</button>
      </div>

      <Table columns={columns} data={data} />
    </div>
  );
}
