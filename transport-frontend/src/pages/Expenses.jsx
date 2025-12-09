import { useState, useEffect } from "react";
import Table from "../components/Table";

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({ vehicle_id: "", title: "", amount: "", date: "", description: "" });

  useEffect(() => {
    fetchVehicles();
    fetchExpenses();
  }, []);

  const fetchVehicles = () => {
    fetch("http://localhost:5000/api/vehicles")
      .then(res => res.json())
      .then(data => setVehicles(Array.isArray(data) ? data : []))
      .catch(console.error);
  };

  const fetchExpenses = () => {
    fetch("http://localhost:5000/api/expenses")
      .then(res => res.json())
      .then(data => setExpenses(Array.isArray(data) ? data : []))
      .catch(console.error);
  };

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = () => {
    fetch("http://localhost:5000/api/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).then(() => {
      setForm({ vehicle_id: "", title: "", amount: "", date: "", description: "" });
      fetchExpenses();
    });
  };

  const handleUpdate = (id, updatedData) => {
    fetch(`http://localhost:5000/api/expenses/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    }).then(fetchExpenses);
  };

  const handleDelete = id => {
    fetch(`http://localhost:5000/api/expenses/${id}`, { method: "DELETE" })
      .then(fetchExpenses);
  };

  const expensesWithVehicle = expenses.map(e => {
    const vehicle = vehicles.find(v => v.id === e.vehicle_id);
    return {
      ...e,
      vehicle_number: vehicle ? vehicle.vehicle_number : "",
      actions: (
        <div style={{ display: "flex", gap: "5px" }}>
          <button onClick={() => handleUpdate(e.id, e)} style={{ background: "green", color: "#fff" }}>Edit</button>
          <button onClick={() => handleDelete(e.id)} style={{ background: "red", color: "#fff" }}>Delete</button>
        </div>
      )
    };
  });

  const columns = [
    { header: "ID", key: "id" },
    { header: "Vehicle", key: "vehicle_number" },
    { header: "Title", key: "title" },
    { header: "Amount", key: "amount" },
    { header: "Date", key: "date" },
    { header: "Description", key: "description" },
    { header: "Actions", key: "actions" },
  ];

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Expenses</h1>
      <div className="flex gap-2 mb-4 flex-wrap">
        <select name="vehicle_id" value={form.vehicle_id} onChange={handleChange} className="border p-1">
          <option value="">Select Vehicle</option>
          {vehicles.map(v => <option key={v.id} value={v.id}>{v.vehicle_number}</option>)}
        </select>
        <input placeholder="Title" name="title" value={form.title} onChange={handleChange} className="border p-1" />
        <input placeholder="Amount" name="amount" value={form.amount} onChange={handleChange} className="border p-1" />
        <input type="date" name="date" value={form.date} onChange={handleChange} className="border p-1" />
        <input placeholder="Description" name="description" value={form.description} onChange={handleChange} className="border p-1" />
        <button onClick={handleAdd} className="bg-blue-500 text-white px-2 py-1">Add Expense</button>
      </div>

      <Table columns={columns} data={expensesWithVehicle} />
    </div>
  );
}
