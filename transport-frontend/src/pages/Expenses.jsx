import { useState } from "react";
import Table from "../components/Table";

export default function Expenses() {
  const [expenses, setExpenses] = useState([
    { id: 1, tripId: 1, amount: 1500, type: "Fuel", description: "Petrol refill" }
  ]);

  const [form, setForm] = useState({ tripId: "", amount: "", type: "", description: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleAdd = () => {
    setExpenses([...expenses, { id: expenses.length + 1, ...form }]);
    setForm({ tripId: "", amount: "", type: "", description: "" });
  };

  return (
    <div>
      <h1>Expenses</h1>
      <input placeholder="Trip ID" name="tripId" value={form.tripId} onChange={handleChange} />
      <input placeholder="Amount" name="amount" value={form.amount} onChange={handleChange} />
      <input placeholder="Type" name="type" value={form.type} onChange={handleChange} />
      <input placeholder="Description" name="description" value={form.description} onChange={handleChange} />
      <button onClick={handleAdd}>Add Expense</button>

      <Table
        columns={["id", "tripId", "amount", "type", "description"]}
        data={expenses}
      />
    </div>
  );
}
