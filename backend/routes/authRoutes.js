import express from "express";
import {
  registerUser,
  loginUser,
} from "../controllers/authController.js";

const router = express.Router();

// Routes
router.post("/register", registerUser);   // POST register new user
router.post("/login", loginUser);         // POST login user

export default router;
