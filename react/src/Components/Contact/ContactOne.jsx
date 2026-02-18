import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import NiceSelect from "../Header/NiceSelect";
import emailjs from "@emailjs/browser";

function ContactOne() {
  const formRef = useRef(null);
  const selectRef = useRef(null);

  const [status, setStatus] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const SITE_KEY = "YOUR_SITE_KEY_HERE";

  const tourOptions = [
    { value: "Baby Shower", label: "Baby Shower" },
    { value: "Naming Ceremony", label: "Naming Ceremony" },
    { value: "Birthday Party", label: "Birthday Party" },
    { value: "Half Saree", label: "Half Saree" },
    { value: "Dhoti Ceremony", label: "Dhoti Ceremony" },
    { value: "Engagement", label: "Engagement" },
    { value: "Haldi Ceremony", label: "Haldi Ceremony" },
    { value: "Mehandi", label: "Mehandi" },
    { value: "Sangeeth", label: "Sangeeth" },
    { value: "Wedding", label: "Wedding" },
    { value: "Reception", label: "Reception" },
    { value: "College Functions", label: "College Functions" },
    { value: "GOVT Events", label: "GOVT Events" },
    { value: "Corporate Events", label: "Corporate Events" }
  ];

  const sendEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    const eventType =
      selectRef.current?.querySelector(".current")?.innerText || "";

    formRef.current.event_type.value = eventType;

    try {
      // ✅ INVISIBLE CAPTCHA
      const token = await window.grecaptcha.execute(SITE_KEY, {
        action: "submit"
      });

      // store captcha token
      formRef.current["g-recaptcha-response"].value = token;

      await emailjs.sendForm(
        "service_73tzxcg",
        "template_nn3yq4r",
        formRef.current,
        "b94JDgI_i1EoCaCIX"
      );

      setIsSuccess(true);
      setStatus("Thank you! Your enquiry has been sent successfully.");

      formRef.current.reset();
    } catch (error) {
      console.error(error);
      setIsSuccess(false);
      setStatus("Captcha verification failed. Please try again.");
    }
  };

  return (
    <div
      className="contact-area3 bg-top-center overflow-hidden"
      style={{
        backgroundImage: "url(/assets/img/bg/contact_img_bg.webp)",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div className="container">
        <div className="row gy-4 justify-content-between align-items-center">

          {/* LEFT */}
          <div className="col-lg-5">
            <div className="pt-80 p-lg-0">
              <div className="title-area pe-xl-5">
                <span className="sub-title text-white">Get in touch</span>
                <h2 className="sec-title text-white">Say hello to us</h2>
                <p className="contact-text text-white">
                  We’d love to hear from you. Our friendly team is always here to chat
                </p>
              </div>
            </div>
          </div>

          {/* FORM */}
          <div className="col-lg-6">
            <div className="contact-form-area">
              <form
                ref={formRef}
                onSubmit={sendEmail}
                className="contact-form2"
                noValidate
              >
                <div className="row">

                  <input type="hidden" name="g-recaptcha-response" />

                  <div className="form-group col-12">
                    <input name="name" placeholder="Full Name" required />
                  </div>

                  <div className="form-group col-12">
                    <input name="email" type="email" placeholder="Email Address" required />
                  </div>

                  <div className="form-group col-12">
                    <input name="mobile" placeholder="Mobile Number" required />
                  </div>

                  <div className="form-group col-12" ref={selectRef}>
                    <NiceSelect
                      options={tourOptions}
                      placeholder="Select Event Type"
                      className="nice-select"
                    />
                    <input type="hidden" name="event_type" />
                  </div>

                  <div className="form-group col-12">
                    <textarea
                      name="message"
                      rows="3"
                      placeholder="Your Message"
                      required
                    ></textarea>
                  </div>
                </div>

                {status && (
                  <div
                    className={`alert mt-3 ${
                      isSuccess ? "alert-success" : "alert-danger"
                    }`}
                  >
                    {status}
                  </div>
                )}

                <div className="form-btn-wrapp">
                  <button type="submit" className="th-btn white-btn">
                    Send Message
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ContactOne;
