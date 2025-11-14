import api from "./axios";

/* ======================================================
   📌 BOOK A NEW APPOINTMENT
====================================================== */
export const createAppointment = async (data) => {
  try {
    const response = await api.post("/appointments/book", data);
    return response.data;
  } catch (error) {
    console.error(
      "❌ Appointment Booking Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

/* ======================================================
   📋 GET ALL APPOINTMENTS (ADMIN)
====================================================== */
export const getAllAppointments = async () => {
  try {
    const response = await api.get("/appointments");
    return response.data;
  } catch (error) {
    console.error(
      "❌ Error fetching all appointments:",
      error.response?.data || error.message
    );
    throw error;
  }
};

/* ======================================================
   👤 GET APPOINTMENTS BY PATIENT ID
====================================================== */
export const getAppointmentsByPatient = async (patientId) => {
  try {
    const response = await api.get(`/appointments/patient/${patientId}`);
    return response.data;
  } catch (error) {
    console.error(
      "❌ Error fetching patient's appointments:",
      error.response?.data || error.message
    );
    throw error;
  }
};

/* ======================================================
   🗓️ UPDATE AN APPOINTMENT
====================================================== */
export const updateAppointment = async (appointmentId, updatedData) => {
  try {
    const response = await api.put(
      `/appointments/${appointmentId}`,
      updatedData
    );
    return response.data;
  } catch (error) {
    console.error(
      "❌ Error updating appointment:",
      error.response?.data || error.message
    );
    throw error;
  }
};

/* ======================================================
   ❌ DELETE AN APPOINTMENT
====================================================== */
export const deleteAppointment = async (appointmentId) => {
  try {
    const response = await api.delete(`/appointments/${appointmentId}`);
    return response.data;
  } catch (error) {
    console.error(
      "❌ Error deleting appointment:",
      error.response?.data || error.message
    );
    throw error;
  }
};
