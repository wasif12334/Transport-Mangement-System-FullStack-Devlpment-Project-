const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ------------------- MySQL Connection -------------------
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // your MySQL username
  password: "",       // your MySQL password
  database: "transport_db"
});

db.connect(err => {
  if (err) throw err;
  console.log("Connected to MySQL database");
});

// ------------------- Vehicles Routes -------------------
// GET all vehicles
app.get("/vehicles", (req, res) => {
  db.query("SELECT * FROM vehicles", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// POST new vehicle
app.post("/vehicles", (req, res) => {
  const { numberPlate, model, capacity } = req.body;
  db.query(
    "INSERT INTO vehicles (numberPlate, model, capacity) VALUES (?, ?, ?)",
    [numberPlate, model, capacity],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id: result.insertId, numberPlate, model, capacity });
    }
  );
});

// DELETE vehicle
app.delete("/vehicles/:id", (req, res) => {
  const id = req.params.id;
  db.query("DELETE FROM vehicles WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Vehicle deleted" });
  });
});

// ------------------- Drivers Routes -------------------
app.get("/drivers", (req, res) => {
  db.query("SELECT * FROM drivers", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.post("/drivers", (req, res) => {
  const { name, phone, licenseNo } = req.body;
  db.query(
    "INSERT INTO drivers (name, phone, licenseNo) VALUES (?, ?, ?)",
    [name, phone, licenseNo],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id: result.insertId, name, phone, licenseNo });
    }
  );
});

app.delete("/drivers/:id", (req, res) => {
  const id = req.params.id;
  db.query("DELETE FROM drivers WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Driver deleted" });
  });
});

// ------------------- Trips Routes -------------------
app.get("/trips", (req, res) => {
  db.query("SELECT * FROM trips", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.post("/trips", (req, res) => {
  const { vehicle, driver, date, route } = req.body;
  db.query(
    "INSERT INTO trips (vehicle, driver, date, route) VALUES (?, ?, ?, ?)",
    [vehicle, driver, date, route],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id: result.insertId, vehicle, driver, date, route });
    }
  );
});

app.delete("/trips/:id", (req, res) => {
  const id = req.params.id;
  db.query("DELETE FROM trips WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Trip deleted" });
  });
});

// ------------------- Expenses Routes -------------------
app.get("/expenses", (req, res) => {
  db.query("SELECT * FROM expenses", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.post("/expenses", (req, res) => {
  const { title, amount, date } = req.body;
  db.query(
    "INSERT INTO expenses (title, amount, date) VALUES (?, ?, ?)",
    [title, amount, date],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id: result.insertId, title, amount, date });
    }
  );
});

app.delete("/expenses/:id", (req, res) => {
  const id = req.params.id;
  db.query("DELETE FROM expenses WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Expense deleted" });
  });
});

// ------------------- Start Server -------------------
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
