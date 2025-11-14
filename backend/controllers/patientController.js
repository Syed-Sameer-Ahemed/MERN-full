import Patient from "../models/Patient.js";

// @desc Get all patients
export const getPatients = async (req, res) => {
  try {
    const patients = await Patient.find();
    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Add new patient
export const addPatient = async (req, res) => {
  try {
    const { name, age, gender, contact, address, disease } = req.body;

    const newPatient = new Patient({ name, age, gender, contact, address, disease });
    await newPatient.save();

    res.status(201).json({ message: "Patient added successfully", patient: newPatient });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get patient by ID
export const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) return res.status(404).json({ message: "Patient not found" });
    res.status(200).json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
