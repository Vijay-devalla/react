import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Sai Vinay Nelluri",
    designation: "Client",
    image: "/assets/img/testimonial/user_img.png",
    text: "They have done an amazing decor work for my sister’s wedding at Shree Convention, Guntur. Initially I felt a bit expensive but at the end it was worthy.",
  },
  {
    name: "Sameer Lucky",
    designation: "Client",
    image: "/assets/img/testimonial/user_img.png",
    text: "I recently had the pleasure of hiring Aica events Team for our special occasion, and I must say, they exceeded all expectations. From start to finish, their professionalism and expertise were evident in every aspect of their service.",

  },
  {
    name: "Ananth Patri",
    designation: "Client",
    image: "/assets/img/testimonial/user_img.png",
    text: "From the beginning to ending… we felt very joyful with your planning and coordination towards our wedding celebration… we Soo impressed… thank you ☺️",
  },
  {
    name: "Phani Patri",
    designation: "Client",
    image: "/assets/img/testimonial/user_img.png",
    text: "I recently attended wedding, and I must say it was an absolutely beautiful and memorable experience. From the moment we arrived, everything was perfectly organized — the venue was stunning, the decorations were elegant, and the entire atmosphere felt magical.",
  },
  {
    name: "Prathuysha Bobbili",
    designation: "Client",
    image: "/assets/img/testimonial/user_img_female.png",
    text: "We recently hired AICA Events for a birthday celebration, and they did a great job! The decorations were tasteful and exactly what we had in mind. Everything ran smoothly, and the team was professional throughout. Really happy with how it turned out—thanks for helping make the day special!",
  },
  {
    name: "Bhagya",
    designation: "Client",
    image: "/assets/img/testimonial/user_img_female.png",
    text: "I have approached several event planners but I think I found the best one for my brother's wedding. Amazing work and friendly manner. Trust me, anyone can proceed blindly with Aica Events.",
  },
];

function TestimonialOne() {
  return (
    <section className="testi-area overflow-hidden space shape-mockup-wrap" id="testi-sec">
      <div className="container-fluid p-0">
        <div className="title-area mb-20 text-center">
          <span className="sub-title">Testimonial</span>
          <h2 className="sec-title">What Clients Say About Us</h2>
        </div>
        <div className="slider-area">
          <Swiper
            modules={[Pagination, Navigation]}
            pagination={{ clickable: true }}
            spaceBetween={30}
            centeredSlides={true}
            loop={true}
            slidesPerGroup={1}
            speed={1200}
            breakpoints={{
              0: { slidesPerView: 1},
              767: { slidesPerView: 2},
              992: { slidesPerView: 2},
              1200: { slidesPerView: 2},
              1400: { slidesPerView: 3},
            }}
            className="testiSlider1 has-shadow"
          >
            {testimonials.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="testi-card">
                  <div className="testi-card_wrapper">
                    <div className="testi-card_profile">
                      <div className="testi-card_avater">
                        <img src={item.image} alt="testimonial" />
                      </div>
                      <div className="media-body">
                        <h3 className="box-title">{item.name}</h3>
                        <span className="testi-card_desig">{item.designation}</span>
                      </div>
                    </div>
                    <div className="testi-card_review">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className="fa-solid fa-star" />
                      ))}
                    </div>
                  </div>
                  <p className="testi-card_text">{item.text}</p>
                  <div className="testi-card-quote">
                    <img src="/assets/img/icon/testi-quote.svg" alt="img" />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="slider-pagination" />
        </div>
      </div>
      <div className="shape-mockup d-none d-xl-block" style={{bottom:"-2%", right:"0%"}}>
        <img src="/assets/img/shape/line2.png" alt="shape" />
      </div>
      <div className="shape-mockup movingX d-none d-xl-block" style={{top:"30%", left:"5%"}}>
        <img src="/assets/img/shape/shape_7.png" alt="shape" />
      </div>
    </section>
  );
}

export default TestimonialOne;
