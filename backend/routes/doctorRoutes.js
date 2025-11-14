import express from "express";
import {
  getDoctors,
  addDoctor,
  getDoctorById,
} from "../controllers/doctorController.js";

const router = express.Router();

// Routes
router.get("/", getDoctors);          // GET all doctors
router.post("/", addDoctor);          // POST new doctor
router.get("/:id", getDoctorById);    // GET single doctor

export default router;
