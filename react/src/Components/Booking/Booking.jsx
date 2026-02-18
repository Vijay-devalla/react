import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import NiceSelect from "../Header/NiceSelect";

function Booking() {
  const formRef = useRef();
  const occasionRef = useRef();
  const locationRef = useRef();

  const [formMessage, setFormMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const occasionOptions = [
    { value: "Baby Shower", label: "Baby Shower" },
    { value: "Birthday", label: "Birthday" },
    { value: "Half-saree", label: "Half-saree" },
    { value: "Dhoti Ceremony", label: "Dhoti Ceremony" },
    { value: "Engagement", label: "Engagement" },
    { value: "Wedding", label: "Wedding" },
    { value: "Corporate Events", label: "Corporate Events" }
  ];

  const locationOptions = [
    { value: "Andhra Pradesh", label: "Andhra Pradesh" },
    { value: "Telangana", label: "Telangana" }
  ];

  const sendEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    // read NiceSelect values
    const occasion =
      occasionRef.current?.querySelector(".current")?.innerText || "";

    const location =
      locationRef.current?.querySelector(".current")?.innerText || "";

    formRef.current.occasion.value = occasion;
    formRef.current.location.value = location;

    if (!occasion || !location || !formRef.current.mobile.value) {
      setMessageType("error");
      setFormMessage("Please fill all required fields.");
      return;
    }

    try {
      await emailjs.sendForm(
        "service_73tzxcg",
        "template_oa842ug",
        formRef.current,
        "b94JDgI_i1EoCaCIX"
      );

      setMessageType("success");
      setFormMessage("Thank you! Your enquiry has been sent successfully.");

      formRef.current.reset();
    } catch (error) {
      console.error(error);
      setMessageType("error");
      setFormMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="booking-sec">
      <div className="container">
        <form
          ref={formRef}
          onSubmit={sendEmail}
          noValidate
          className="booking-form"
        >
          <div className="input-wrap">
            <div className="row align-items-center justify-content-between">

              {/* Occasion */}
              <div className="form-group col-md-6 col-lg-auto" ref={occasionRef}>
                <div className="icon">
                  <i className="fa-light fa-route" />
                </div>
                <div className="search-input">
                  <label>Occasion</label>
                  <NiceSelect
                    options={occasionOptions}
                    defaultValue="Select Occasion"
                  />
                  <input type="hidden" name="occasion" />
                </div>
              </div>

              {/* Location */}
              <div className="form-group col-md-6 col-lg-auto" ref={locationRef}>
                <div className="icon">
                  <i className="fa-regular fa-location-dot" />
                </div>
                <div className="search-input">
                  <label>Location</label>
                  <NiceSelect
                    options={locationOptions}
                    defaultValue="Select Location"
                  />
                  <input type="hidden" name="location" />
                </div>
              </div>

              {/* Date */}
              <div className="form-group col-md-6 col-lg-auto">
                <div className="icon">
                  <i className="fa-light fa-calendar-days" />
                </div>
                <div className="search-input">
                  <label>Date</label>
                  <input type="date" name="date" required />
                </div>
              </div>

              {/* Mobile */}
              <div className="form-group col-md-6 col-lg-auto">
                <div className="icon">
                  <i className="fa-light fa-phone" />
                </div>
                <div className="search-input">
                  <label>Mobile Number</label>
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Enter Mobile Number"
                    required
                  />
                </div>
              </div>

              {/* Button */}
              <div className="form-btn col-md-12 col-lg-auto">
                <button type="submit" className="th-btn">
                  Send Enquiry
                </button>
              </div>
            </div>

            {/* ✅ MESSAGE */}
            {formMessage && (
              <div
                style={{
                  marginTop: "15px",
                  fontWeight: "600",
                  color:
                    messageType === "success" ? "green" : "red"
                }}
              >
                {formMessage}
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default Booking;
