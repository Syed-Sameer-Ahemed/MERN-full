import React from "react";

const DoctorCard = ({ doctor }) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow-sm h-100 text-center">
        <img
          src={doctor.image || "https://via.placeholder.com/150"}
          className="card-img-top"
          alt={doctor.name}
        />
        <div className="card-body">
          <h5 className="card-title text-primary">{doctor.name}</h5>
          <p className="card-text">{doctor.specialization}</p>
          <p className="text-muted">{doctor.department}</p>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
