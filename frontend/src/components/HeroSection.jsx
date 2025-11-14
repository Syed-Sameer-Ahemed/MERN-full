import React from "react";

const HeroSection = () => {
  return (
    <section className="bg-light py-5 text-center">
      <div className="container">
        <h1 className="display-5 fw-bold text-primary mb-3">
          Welcome to MedCare Hospital
        </h1>
        <p className="lead text-muted mb-4">
          Providing compassionate healthcare services with modern technology and expert doctors.
        </p>
        <a href="/appointments" className="btn btn-primary btn-lg">
          Book Appointment
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
