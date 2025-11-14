import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
    contact: { type: String, required: true },
    address: { type: String },
    disease: { type: String },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
    admittedDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Patient = mongoose.model("Patient", patientSchema);
export default Patient;
