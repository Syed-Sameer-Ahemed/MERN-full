import React from "react";

const AdminDashboard = () => {
  return (
    <div className="container my-5">
      <h2 className="text-center text-primary mb-4">Admin Dashboard</h2>
      <div className="row text-center">
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm p-4">
            <h5>Total Patients</h5>
            <p className="fs-4 fw-bold text-primary">120</p>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow-sm p-4">
            <h5>Active Doctors</h5>
            <p className="fs-4 fw-bold text-success">45</p>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow-sm p-4">
            <h5>Appointments Today</h5>
            <p className="fs-4 fw-bold text-danger">28</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
