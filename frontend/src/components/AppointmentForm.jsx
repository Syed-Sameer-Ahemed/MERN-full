import React, { useState } from "react";
import { createAppointment } from "../api/appointmentAPI"; // Import API

const AppointmentForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    doctor: "",
    date: "",
  });

  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit appointment to backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await createAppointment(formData);
      console.log("Appointment Saved:", res);

      alert("🎉 Appointment booked successfully!");

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        doctor: "",
        date: "",
      });
    } catch (error) {
      console.error("Error booking appointment:", error);
      alert("❌ Failed to book appointment. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="container my-5">
      <h2 className="text-center text-primary mb-4">Book an Appointment</h2>

      <form
        className="mx-auto"
        style={{ maxWidth: "600px" }}
        onSubmit={handleSubmit}
      >
        {/* Name */}
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Phone */}
        <div className="mb-3">
          <label className="form-label">Phone</label>
          <input
            type="tel"
            className="form-control"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        {/* Doctor */}
        <div className="mb-3">
          <label className="form-label">Doctor</label>
          <input
            type="text"
            className="form-control"
            name="doctor"
            value={formData.doctor}
            onChange={handleChange}
          />
        </div>

        {/* Date */}
        <div className="mb-3">
          <label className="form-label">Preferred Date</label>
          <input
            type="date"
            className="form-control"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        {/* Submit */}
        <button
          className="btn btn-primary w-100"
          type="submit"
          disabled={loading}
        >
          {loading ? "Booking..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default AppointmentForm;
