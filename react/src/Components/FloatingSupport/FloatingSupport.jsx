// FloatingSupport.jsx
import React, { useState } from "react";
import { FaHeadset, FaTimes } from "react-icons/fa";
import "./FloatingSupport.css";

const FloatingSupport = () => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Allow only numbers for mobile
    if (name === "mobile" && !/^\d*$/.test(value)) return;

    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Support request:", formData);
    alert("Support request sent!");
    setFormData({ name: "", email: "", mobile: "", message: "" });
    setOpen(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button className="support-float-btn" onClick={() => setOpen(!open)}>
        {open ? <FaTimes /> : <FaHeadset />}
        <span>Get Support</span>
      </button>

      {/* Support Form Popup */}
      {open && (
        <div className="support-popup">
          <h4>Get Support</h4>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="mobile"
              placeholder="Mobile Number"
              value={formData.mobile}
              onChange={handleChange}
              maxLength="10"
              required
            />

            <textarea
              name="message"
              placeholder="How can we help?"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">Submit</button>
          </form>
        </div>
      )}
    </>
  );
};

export default FloatingSupport;
