import express from "express";
import {
  getStaff,
  addStaff,
  deleteStaff,
} from "../controllers/staffController.js";

const router = express.Router();

// Routes
router.get("/", getStaff);               // GET all staff
router.post("/", addStaff);              // POST add staff
router.delete("/:id", deleteStaff);      // DELETE staff by ID

export default router;
