import { useState } from "react";
import Table from "../components/Table";

export default function Trips() {
  const [trips, setTrips] = useState([
    { id: 1, vehicle: "ABC-123", driver: "Ali Khan", from: "Taxila", to: "Islamabad", status: "Pending" }
  ]);

  const [form, setForm] = useState({ vehicle: "", driver: "", from: "", to: "", status: "Pending" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleAdd = () => {
    setTrips([...trips, { id: trips.length + 1, ...form }]);
    setForm({ vehicle: "", driver: "", from: "", to: "", status: "Pending" });
  };

  return (
    <div>
      <h1>Trips</h1>
      <input placeholder="Vehicle" name="vehicle" value={form.vehicle} onChange={handleChange} />
      <input placeholder="Driver" name="driver" value={form.driver} onChange={handleChange} />
      <input placeholder="From" name="from" value={form.from} onChange={handleChange} />
      <input placeholder="To" name="to" value={form.to} onChange={handleChange} />
      <button onClick={handleAdd}>Assign Trip</button>

      <Table
        columns={["id", "vehicle", "driver", "from", "to", "status"]}
        data={trips}
      />
    </div>
  );
}
