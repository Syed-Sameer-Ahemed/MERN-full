import React, { useState } from "react";

const ContactForm = () => {
  const [message, setMessage] = useState({ name: "", email: "", text: "" });

  const handleChange = (e) => {
    setMessage({ ...message, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your message has been sent!");
    setMessage({ name: "", email: "", text: "" });
  };

  return (
    <div className="container my-5">
      <h2 className="text-center text-primary mb-4">Contact Us</h2>
      <form className="mx-auto" style={{ maxWidth: "600px" }} onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={message.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={message.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Message</label>
          <textarea
            className="form-control"
            name="text"
            rows="4"
            value={message.text}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <button className="btn btn-primary w-100" type="submit">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
