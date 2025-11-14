import Appointment from "../models/Appointment.js";

/* -----------------------------
   📌 Create and Save Appointment
------------------------------- */
export const createAppointment = async (req, res) => {
  try {
    const { name, email, phone, doctor, date } = req.body;

    console.log("Incoming Data:", req.body); // DEBUG

    if (!name || !email || !phone || !doctor || !date) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const newAppointment = new Appointment({
      name,
      email,
      phone,
      doctor,
      date,
    });

    const saved = await newAppointment.save();

    console.log("Saved Appointment:", saved);

    res.status(201).json({
      message: "Appointment booked successfully",
      appointment: saved,
    });

  } catch (error) {
    console.error("Save Error:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
