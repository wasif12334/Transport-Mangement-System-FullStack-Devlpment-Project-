import { useState } from "react";
import Table from "../components/Table";

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([
    { id: 1, numberPlate: "ABC-123", model: "Toyota Hiace", capacity: 14 },
    { id: 2, numberPlate: "XYZ-456", model: "Suzuki Van", capacity: 7 }
  ]);

  const [form, setForm] = useState({ numberPlate: "", model: "", capacity: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleAdd = () => {
    setVehicles([...vehicles, { id: vehicles.length + 1, ...form }]);
    setForm({ numberPlate: "", model: "", capacity: "" });
  };

  return (
    <div>
      <h1>Vehicles</h1>
      <input placeholder="Number Plate" name="numberPlate" value={form.numberPlate} onChange={handleChange} />
      <input placeholder="Model" name="model" value={form.model} onChange={handleChange} />
      <input placeholder="Capacity" name="capacity" value={form.capacity} onChange={handleChange} />
      <button onClick={handleAdd}>Add Vehicle</button>

      <Table
        columns={["id", "numberPlate", "model", "capacity"]}
        data={vehicles}
      />
    </div>
  );
}
