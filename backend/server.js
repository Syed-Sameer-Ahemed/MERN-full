import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

// Route Files
import authRoutes from "./routes/authRoutes.js";
import patientRoutes from "./routes/patientRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import staffRoutes from "./routes/staffRoutes.js";

// Load environment variables
dotenv.config();

const app = express();

/* ---------------------------------------
   ⭐ MIDDLEWARE (Must be BEFORE routes)
---------------------------------------- */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // <— Added this

/* ---------------------------------------
   ⭐ CONNECT DATABASE
---------------------------------------- */
connectDB();

/* ---------------------------------------
   ⭐ API ROUTES
---------------------------------------- */
app.use("/api/auth", authRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/staff", staffRoutes);

/* ---------------------------------------
   ⭐ DEFAULT ROUTE
---------------------------------------- */
app.get("/", (req, res) => {
  res.send("Hospital Management API is running...");
});

/* ---------------------------------------
   ⭐ GLOBAL ERROR HANDLER
---------------------------------------- */
app.use((err, req, res, next) => {
  console.error("❌ SERVER ERROR:", err.stack);
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
});

/* ---------------------------------------
   ⭐ START SERVER
---------------------------------------- */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
