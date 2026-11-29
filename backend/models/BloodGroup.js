const mongoose = require("mongoose");

const bloodGroupSchema = new mongoose.Schema({
  group: {
    type: String,
    required: true,
    unique: true,
    enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]
  }
});

module.exports = mongoose.model("BloodGroup", bloodGroupSchema);