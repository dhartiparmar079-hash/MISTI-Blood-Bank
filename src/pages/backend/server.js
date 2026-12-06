
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Donor = require("./models/Donor");
console.log("Donor Model Loaded:", typeof Donor);
console.log("TEST 123");
console.log("Donor value:", Donor);

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MISTI MongoDB Connected!"))
  .catch((error) => console.log("MongoDB Error:", error.message));

// Add Donor
app.post("/api/donors", async (req, res) => {
  try {
    const donor = new Donor(req.body);
    await donor.save();
    res.status(201).json({
      message: "Donor saved successfully!",
      donor
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get Donors
app.get("/api/donors", async (req, res) => {
  try {
    const donors = await Donor.find();
    res.json(donors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Home
app.get("/", (req, res) => {
  res.send("MISTI Blood Bank Backend is Running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log("MISTI SERVER FILE LOADED");
});

