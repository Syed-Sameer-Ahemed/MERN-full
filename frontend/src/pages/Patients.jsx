import React from "react";

const Patients = () => {
  return (
    <div className="container my-5">
      <h2 className="text-center text-primary mb-4">Our Patients</h2>
      <p className="text-center lead">
        We’ve proudly treated thousands of patients with care, compassion, and
        cutting-edge medical technology.
      </p>
      <ul className="list-group mx-auto" style={{ maxWidth: "600px" }}>
        <li className="list-group-item">John Smith - Heart Surgery</li>
        <li className="list-group-item">Amrita Patel - Diabetes Treatment</li>
        <li className="list-group-item">Ravi Sharma - Bone Fracture</li>
      </ul>
    </div>
  );
};

export default Patients;
