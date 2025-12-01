import { useState } from "react";
import Table from "../components/Table";

export default function Drivers() {
  const [drivers, setDrivers] = useState([
    { id: 1, name: "Ali Khan", phone: "03001234567", licenseNo: "L-123" }
  ]);
  const [form, setForm] = useState({ name: "", phone: "", licenseNo: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleAdd = () => {
    setDrivers([...drivers, { id: drivers.length + 1, ...form }]);
    setForm({ name: "", phone: "", licenseNo: "" });
  };

  return (
    <div>
      <h1>Drivers</h1>
      <input placeholder="Name" name="name" value={form.name} onChange={handleChange} />
      <input placeholder="Phone" name="phone" value={form.phone} onChange={handleChange} />
      <input placeholder="License No" name="licenseNo" value={form.licenseNo} onChange={handleChange} />
      <button onClick={handleAdd}>Add Driver</button>

      <Table
        columns={["id", "name", "phone", "licenseNo"]}
        data={drivers}
      />
    </div>
  );
}
