const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  date: String,
 problem: String,
});

module.exports = mongoose.model("Appointment", appointmentSchema);