import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import { Link } from "react-router-dom";

/* =======================
   Destination Data
======================= */
const destinations = [
  {
    id: 1,
    name: "Client One",
    packageText: "Premium Package",
    image: "/assets/img/destination/video_test.png",
    videoUrl: "https://youtu.be/xRNQp-XuJuU?si=X9vwq_Y2FhebB8kI",
  },
  {
    id: 2,
    name: "Client Two",
    packageText: "Gold Package",
    image: "/assets/img/destination/video_test_two.png",
    videoUrl: "https://youtu.be/xRNQp-XuJuU?si=X9vwq_Y2FhebB8kI",
  },
  {
    id: 3,
    name: "Client Three",
    packageText: "Standard Package",
    image: "/assets/img/destination/video_test_three.png",
    videoUrl: "https://youtu.be/xRNQp-XuJuU?si=X9vwq_Y2FhebB8kI",
  },
  {
    id: 4,
    name: "Client Four",
    packageText: "Couple Package",
    image: "/assets/img/destination/video_test_two.png",
    videoUrl: "https://youtu.be/xRNQp-XuJuU?si=X9vwq_Y2FhebB8kI",
  },
  {
    id: 5,
    name: "Client Five",
    packageText: "Luxury Package",
    image: "/assets/img/destination/video_test.png",
    videoUrl: "https://youtu.be/xRNQp-XuJuU?si=X9vwq_Y2FhebB8kI",
  },
];

/* =======================
   Swiper Options
======================= */
const sliderOptions = {
  modules: [EffectCoverflow],
  effect: "coverflow",
  centeredSlides: true,
  slidesPerView: "5",
  initialSlide: 0,
  grabCursor: true,
  loop: true,
  speed: 1500,
  coverflowEffect: {
    rotate: 0,
    stretch: 95,
    depth: 212,
    modifier: 1,
  },
  breakpoints: {
    0: { slidesPerView: 1 },
    576: { slidesPerView: 2 },
    992: { slidesPerView: 3 },
    1200: { slidesPerView: 3 },
  },
};

/* =======================
   Component
======================= */
function DestinationOne() {
  const [cursorActive, setCursorActive] = useState(false);

  useEffect(() => {
    const sliderWrap = document.querySelector(".slider-drag-wrap");
    const sliderLinks = document.querySelectorAll(".slider-drag-wrap a");

    const handleMouseEnter = () => setCursorActive(true);
    const handleMouseLeave = () => setCursorActive(false);

    if (sliderWrap) {
      sliderWrap.addEventListener("mouseenter", handleMouseEnter);
      sliderWrap.addEventListener("mouseleave", handleMouseLeave);
    }

    sliderLinks.forEach((link) => {
      link.addEventListener("mouseenter", () => setCursorActive(false));
      link.addEventListener("mouseleave", () => setCursorActive(true));
    });

    return () => {
      if (sliderWrap) {
        sliderWrap.removeEventListener("mouseenter", handleMouseEnter);
        sliderWrap.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  return (
    <div className="position-relative overflow-hidden">
      <div className="container">
        <div className="title-area text-center">
          <span className="sub-title">Top Destination</span>
          <h2 className="sec-title">Popular Destination</h2>
        </div>

        <div className={`slider-drag-wrap ${cursorActive ? "active" : ""}`}>
          <Swiper {...sliderOptions} className="destination-slider">
            {destinations.map((dest) => (
              <SwiperSlide key={dest.id}>
                <div className="destination-box gsap-cursor">
                  <div className="destination-img">
                    <img src={dest.image} alt={dest.name} />

                    <div className="destination-content">
                      <div className="media-left">
                        <h4 className="box-title">
                          <Link to={`/destination/${dest.id}`}>
                            {dest.name}
                          </Link>
                        </h4>

                        {/* ✅ TEXT instead of number */}
                        <span className="destination-subtitle">
                          {dest.packageText}
                        </span>
                      </div>

                      <div>
                        <a
                          href={dest.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="th-btn style2 th-icon"
                        >
                          Watch Video
                        </a>
                      </div>
                    </div>

                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}

export default DestinationOne;
