import React from "react";
import HeroSection from "../components/HeroSection";
import DoctorCard from "../components/DoctorCard";
import Footer from "../components/Footer";

const Home = () => {
  const doctors = [
    { name: "Dr. Ayesha Khan", specialization: "Cardiologist", department: "Cardiology" },
    { name: "Dr. Sameer Patel", specialization: "Neurologist", department: "Neurology" },
    { name: "Dr. Anita Rao", specialization: "Pediatrician", department: "Pediatrics" },
  ];

  return (
    <>
      <HeroSection />
      <section className="container my-5">
        <h2 className="text-center text-primary mb-4">Our Top Doctors</h2>
        <div className="row">
          {doctors.map((doc, index) => (
            <DoctorCard key={index} doctor={doc} />
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Home;
