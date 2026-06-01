const express = require("express");

const router = express.Router();

const Appointment = require("../models/Appointment");

router.post("/book", async (req, res) => {

  try {

    const newAppointment = new Appointment(req.body);

    await newAppointment.save();

    res.json({
      message: "Appointment Booked Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error booking appointment",
    });
  }

});

module.exports = router;