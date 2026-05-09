const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Fix DNS issue on Windows
require("dns").setDefaultResultOrder("ipv4first");

const app = express();

app.use(cors());
app.use(express.json());

// DB Connection
const DB_URL = "mongodb://127.0.0.1:27017/mydb";

mongoose
  .connect(DB_URL)
  .then(() => console.log("✅ Database Connected Successfully!"))
  .catch((err) => console.error("❌ Connection Failed:", err.message));

// Schema
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age:  { type: Number, required: true },
});

const Student = mongoose.model("Student", studentSchema);

// ADD Student
app.post("/add", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ message: "Student Added!", student });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET All Students
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE Student
app.put("/update/:id", async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: "Student Updated!", updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE Student
app.delete("/delete/:id", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student Deleted!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start Server
app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
