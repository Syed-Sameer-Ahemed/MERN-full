import React from "react";
import DoctorCard from "../components/DoctorCard";

const Doctors = () => {
  const doctors = [
    { name: "Dr. Ayesha Khan", specialization: "Cardiologist", department: "Cardiology" },
    { name: "Dr. Rahul Mehta", specialization: "Orthopedic Surgeon", department: "Orthopedics" },
    { name: "Dr. Priya Das", specialization: "Dermatologist", department: "Skin Care" },
  ];

  return (
    <div className="container my-5">
      <h2 className="text-center text-primary mb-4">Meet Our Doctors</h2>
      <div className="row">
        {doctors.map((doctor, index) => (
          <DoctorCard key={index} doctor={doctor} />
        ))}
      </div>
    </div>
  );
};

export default Doctors;
