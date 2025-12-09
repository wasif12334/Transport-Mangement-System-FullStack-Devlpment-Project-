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
  user: "root",       
  password: "wasif123",
  database: "transport_db"
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected...");
});

// ------------------- CRUD for Drivers -------------------
app.get("/api/drivers", (req, res) => {
  db.query("SELECT * FROM drivers", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.post("/api/drivers", (req, res) => {
  db.query("INSERT INTO drivers SET ?", req.body, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Driver added", id: result.insertId });
  });
});

app.put("/api/drivers/:id", (req, res) => {
  db.query("UPDATE drivers SET ? WHERE id = ?", [req.body, req.params.id], err => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Driver updated" });
  });
});

app.delete("/api/drivers/:id", (req, res) => {
  db.query("DELETE FROM drivers WHERE id = ?", [req.params.id], err => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Driver deleted" });
  });
});

// ------------------- CRUD for Vehicles -------------------
app.get("/api/vehicles", (req, res) => {
  db.query("SELECT * FROM vehicles", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.post("/api/vehicles", (req, res) => {
  db.query("INSERT INTO vehicles SET ?", req.body, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Vehicle added", id: result.insertId });
  });
});

app.put("/api/vehicles/:id", (req, res) => {
  db.query("UPDATE vehicles SET ? WHERE id = ?", [req.body, req.params.id], err => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Vehicle updated" });
  });
});

app.delete("/api/vehicles/:id", (req, res) => {
  db.query("DELETE FROM vehicles WHERE id = ?", [req.params.id], err => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Vehicle deleted" });
  });
});

// ------------------- CRUD for Trips -------------------
app.get("/api/trips", (req, res) => {
  db.query("SELECT * FROM trips", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.post("/api/trips", (req, res) => {
  db.query("INSERT INTO trips SET ?", req.body, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Trip added", id: result.insertId });
  });
});

app.put("/api/trips/:id", (req, res) => {
  db.query("UPDATE trips SET ? WHERE id = ?", [req.body, req.params.id], err => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Trip updated" });
  });
});

app.delete("/api/trips/:id", (req, res) => {
  db.query("DELETE FROM trips WHERE id = ?", [req.params.id], err => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Trip deleted" });
  });
});

// ------------------- CRUD for Expenses -------------------
app.get("/api/expenses", (req, res) => {
  db.query("SELECT * FROM expenses", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.post("/api/expenses", (req, res) => {
  db.query("INSERT INTO expenses SET ?", req.body, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Expense added", id: result.insertId });
  });
});

app.put("/api/expenses/:id", (req, res) => {
  db.query("UPDATE expenses SET ? WHERE id = ?", [req.body, req.params.id], err => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Expense updated" });
  });
});

app.delete("/api/expenses/:id", (req, res) => {
  db.query("DELETE FROM expenses WHERE id = ?", [req.params.id], err => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Expense deleted" });
  });
});

// ------------------- Start Server -------------------
app.listen(5000, () => console.log("Server running on port 5000"));
