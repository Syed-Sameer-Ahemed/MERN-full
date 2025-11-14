import express from "express";
import {
  getPatients,
  addPatient,
  getPatientById,
} from "../controllers/patientController.js";

const router = express.Router();

// Routes
router.get("/", getPatients);          // GET all patients
router.post("/", addPatient);          // POST add new patient
router.get("/:id", getPatientById);    // GET single patient by ID

export default router;
