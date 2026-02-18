import React, { useState } from "react";
import { Link } from "react-router-dom";
import NiceSelect from "../Header/NiceSelect";
import Modal from "react-modal";
import emailjs from "@emailjs/browser";

Modal.setAppElement("#root");

function BookATour() {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  const countryOptions = [
    { value: "Birthday", label: "Birthday" },
    { value: "Half Saree", label: "Half-Saree" },
    { value: "Dhoti Ceremony", label: "Dhoti Ceremony" },
    { value: "Wedding", label: "Wedding" },
    { value: "Sangeet", label: "Sangeet" },
    { value: "Reception", label: "Reception" },
    
  ];

    const hearUS = [
    { value: "Facebook", label: "Facebook" },
    { value: "Instagram", label: "Instagram" },
    { value: "Google", label: "Google" },
    { value: "Youtube", label: "Youtube" },
    { value: "Friends & family Refers", label: "Friends & Family Refers" },
    { value: "Old Client", label: "Old Client" },
    
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        e.target,
        "YOUR_PUBLIC_KEY"
      )
      .then(
        () => {
          setFormMessage("Message sent successfully!");
          e.target.reset();
        },
        () => {
          setFormMessage("Something went wrong. Please try again.");
        }
      );
  };

  return (
    <div
      className="space-extra2-top space-extra2-bottom"
      style={{
        background: "url(/assets/img/bg/video_img_bg_1.webp)",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      <div className="container">
        <div className="row flex-row-reverse justify-content-center align-items-center">
          <div className="col-lg-6">
            <div className="video-box1">
              <button
                className="play-btn style2 popup-video"
                onClick={() => setModalIsOpen(true)}
              >
                <i className="fa-sharp fa-solid fa-play" />
              </button>
            </div>
          </div>

          <div className="col-lg-6">
            <form
              className="contact-form style2 ajax-contact"
              onSubmit={handleSubmit}
            >
              <h3 className="sec-title mb-30 text-capitalize">
                Book a Appointment
              </h3>

              <div className="row">
                <div className="col-12 form-group">
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    placeholder="First Name"
                    required
                  />
                  <img src="assets/img/icon/user.svg" alt="" />
                </div>

                <div className="col-12 form-group">
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    placeholder="Your Mail"
                    required
                  />
                  <img src="assets/img/icon/mail.svg" alt="" />
                </div>

                {/* ✅ Phone Number Added */}
                <div className="col-12 form-group">
                  <input
                    type="tel"
                    className="form-control"
                    name="phone"
                    placeholder="Phone Number"
                    required
                  />
                  <img src="assets/img/icon/phone.svg" alt="" />
                </div>

                <div className="form-group col-12">
                  <NiceSelect
                    options={countryOptions}
                    defaultValue="Select your Occasion Type"
                    name="occasion_type"
                  />
                </div>
                 <div className="form-group col-12">
                  <NiceSelect
                    options={hearUS}
                    defaultValue="Select You Heard Us From"
                    name="hear_about"
                  />
                </div>

                <div className="form-group col-12">
                  <textarea
                    name="message"
                    cols={30}
                    rows={3}
                    className="form-control"
                    placeholder="Your Message"
                  />
                  <img src="assets/img/icon/chat.svg" alt="" />
                </div>

                <div className="form-btn col-12 mt-24">
                  <button type="submit" className="th-btn style3">
                    Send message
                    <img src="assets/img/icon/plane.svg" alt="" />
                  </button>
                </div>
              </div>

              {formMessage && (
                <p className="form-messages mb-0 mt-3">{formMessage}</p>
              )}
            </form>
          </div>
        </div>
      </div>

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsOpen(false)}
        contentLabel="Video Popup"
        className="video-modal"
        overlayClassName="video-modal-overlay"
      >
        <button
          className="close-btn"
          onClick={() => setModalIsOpen(false)}
        >
          &times;
        </button>

        <iframe
          width="100%"
          height="400px"
          src="https://www.youtube.com/embed/cQfIUPw72Dk"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </Modal>
    </div>
  );
}

export default BookATour;
