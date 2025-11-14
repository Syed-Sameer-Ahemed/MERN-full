import Doctor from "../models/Doctor.js";

// @desc Get all doctors
export const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Add a new doctor
export const addDoctor = async (req, res) => {
  try {
    const { name, specialization, experience, email, phone } = req.body;

    const doctor = new Doctor({ name, specialization, experience, email, phone });
    await doctor.save();

    res.status(201).json({ message: "Doctor added successfully", doctor });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get doctor by ID
export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    res.status(200).json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
