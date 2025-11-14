import React from "react";

const Services = () => {
  const services = [
    "Cardiology",
    "Neurology",
    "Pediatrics",
    "Orthopedics",
    "Dermatology",
    "Emergency Services",
  ];

  return (
    <div className="container my-5">
      <h2 className="text-center text-primary mb-4">Our Medical Services</h2>
      <div className="row text-center">
        {services.map((service, index) => (
          <div key={index} className="col-md-4 mb-4">
            <div className="card p-4 shadow-sm h-100">
              <h5 className="text-primary fw-bold">{service}</h5>
              <p className="text-muted">High-quality care in {service.toLowerCase()} department.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
