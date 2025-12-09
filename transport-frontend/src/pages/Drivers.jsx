import { useState, useEffect } from "react";
import Table from "../components/Table";

export default function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [form, setForm] = useState({ id: null, name: "", phone: "", license_number: "", address: "" });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    fetchDrivers();
  }, []);

  const fetchDrivers = () => {
    fetch("http://localhost:5000/api/drivers")
      .then(res => res.json())
      .then(data => setDrivers(Array.isArray(data) ? data : []))
      .catch(console.error);
  };

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  // ADD or UPDATE driver
  const handleSubmit = () => {
    if (editing) {
      fetch(`http://localhost:5000/api/drivers/${form.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      }).then(() => {
        setForm({ id: null, name: "", phone: "", license_number: "", address: "" });
        setEditing(false);
        fetchDrivers();
      });
    } else {
      fetch("http://localhost:5000/api/drivers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      }).then(() => {
        setForm({ id: null, name: "", phone: "", license_number: "", address: "" });
        fetchDrivers();
      });
    }
  };

  const handleEdit = driver => {
    setForm(driver);
    setEditing(true);
  };

  const handleDelete = id => {
    if (window.confirm("Are you sure you want to delete this driver?")) {
      fetch(`http://localhost:5000/api/drivers/${id}`, { method: "DELETE" })
        .then(() => fetchDrivers());
    }
  };

  const columns = [
    { header: "ID", key: "id" },
    { header: "Name", key: "name" },
    { header: "Phone", key: "phone" },
    { header: "License Number", key: "license_number" },
    { header: "Address", key: "address" },
    { header: "Actions", key: "actions" },
  ];

  const dataWithActions = drivers.map(d => ({
    ...d,
    actions: (
      <div style={{ display: "flex", gap: "5px" }}>
        <button onClick={() => handleEdit(d)} style={{ padding: "2px 5px", background: "orange", color: "#fff" }}>Edit</button>
        <button onClick={() => handleDelete(d.id)} style={{ padding: "2px 5px", background: "red", color: "#fff" }}>Delete</button>
      </div>
    )
  }));

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Drivers</h1>
      <div className="flex gap-2 mb-4 flex-wrap">
        <input placeholder="Name" name="name" value={form.name} onChange={handleChange} className="border p-1" />
        <input placeholder="Phone" name="phone" value={form.phone} onChange={handleChange} className="border p-1" />
        <input placeholder="License No" name="license_number" value={form.license_number} onChange={handleChange} className="border p-1" />
        <input placeholder="Address" name="address" value={form.address} onChange={handleChange} className="border p-1" />
        <button onClick={handleSubmit} className="bg-blue-500 text-white px-2 py-1">
          {editing ? "Update" : "Add"}
        </button>
      </div>

      <Table columns={columns} data={dataWithActions} />
    </div>
  );
}
