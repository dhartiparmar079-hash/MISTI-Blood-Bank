
const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  name: {
    type: String,
    required: true
  },

  mobile: {
    type: String,
    required: true
  },

  bloodGroup: {
    type: String,
    required: true
  },

  city: {
    type: String,
    required: true
  },

  status: {
    type: String,
    default: "Pending"
  }
});

module.exports = mongoose.model("Request", requestSchema);
