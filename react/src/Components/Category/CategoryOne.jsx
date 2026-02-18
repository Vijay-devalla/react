import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Link } from "react-router-dom";

const CategoryOne = () => {
  const swiperRef = useRef(null);

  const categories = [
    { id: 1, title: "Baby Shower", imgSrc: "/assets/img/category/category_img_one.webp" },
    { id: 2, title: "Naming Ceremony", imgSrc: "/assets/img/category/category_img_three.webp" },
    { id: 3, title: "Birthday", imgSrc: "/assets/img/category/category_img_four.webp" },
    { id: 4, title: "Half-Saree Events", imgSrc: "/assets/img/category/category_img_five.webp" },
    { id: 5, title: "Dhoti Ceremony", imgSrc: "/assets/img/category/category_img_six.webp" },
    { id: 6, title: "Engagement", imgSrc: "/assets/img/category/category_img_seven.webp" },
    { id: 7, title: "Haldi Ceremony", imgSrc: "/assets/img/category/category_img_eight.webp" },
    { id: 8, title: "Mehandi Ceremony", imgSrc: "/assets/img/category/category_img_nine.webp" },
    { id: 9, title: "Sangeeth", imgSrc: "/assets/img/category/category_img_sangeet.webp" },
    { id: 10, title: "Wedding", imgSrc: "/assets/img/category/category_img_wedding.webp" },
    { id: 11, title: "Reception", imgSrc: "/assets/img/category/category_img_reception.webp" },
    { id: 12, title: "College Events", imgSrc: "/assets/img/category/category_img_college.webp" },
    { id: 13, title: "Govt Events", imgSrc: "/assets/img/category/category_img_govt.webp" },
    { id: 13, title: "Corporate Events", imgSrc: "/assets/img/category/category_img_corporate.webp" },

  ];

  useEffect(() => {
    if (!swiperRef.current) return;

    const swiperInstance = swiperRef.current.swiper;

    // ✅ Start autoplay properly
    if (swiperInstance && swiperInstance.autoplay) {
      swiperInstance.autoplay.start();
    }
    // ✅ Custom pagination with numbers
    if (swiperInstance.pagination) {
      swiperInstance.pagination.renderBullet = function (index, className) {
        let formattedNumber = index + 1 < 10 ? "0" + (index + 1) : index + 1;
        return `<span class="${className} number">${formattedNumber}</span>`;
      };
      swiperInstance.pagination.init();
      swiperInstance.pagination.update();
    }
    // ✅ Custom wheel effect for category slider
    const multiplier = {
      translate: 0.1,
      rotate: 0.01,
    };

    const calculateWheel = () => {
      const slides = document.querySelectorAll(".single");
      slides.forEach((slide) => {
        const rect = slide.getBoundingClientRect();
        const r = window.innerWidth * 0.5 - (rect.x + rect.width * 0.5);
        let ty = Math.abs(r) * multiplier.translate - rect.width * multiplier.translate;

        if (ty < 0) {
          ty = 0;
        }
        const transformOrigin = r < 0 ? "left top" : "right top";
        slide.style.transform = `translate(0, ${ty}px) rotate(${-r * multiplier.rotate}deg)`;
        slide.style.transformOrigin = transformOrigin;
      });
    };

    const raf = () => {
      requestAnimationFrame(raf);
      calculateWheel();
    };

    raf();

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      className="category-area bg-top-center"
      style={{ backgroundImage: "url(/assets/img/bg/category_bg_img.webp", backgroundRepeat: "no-repeat",  }}
    >
      <div className="container th-container">
        <div className="title-area text-center">
          <span className="sub-title" style={{color:'#fff'}}>Wonderful Place For You</span>
          <h2 className="sec-title" style={{color:'#fff'}}>Top Servicces</h2>
        </div>

        <Swiper
          ref={swiperRef}
          modules={[Pagination, Autoplay]}
          slidesPerView={1}
          breakpoints={{
            576: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
            1200: { slidesPerView: 3 },
            1400: { slidesPerView: 5 },
          }}
          spaceBetween={40}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          speed={1000}
          pagination={{
            clickable: true,
            el: ".swiper-pagination",
            type: "bullets"
          }} // ✅ Defined renderBullet inside pagination
          className="th-slider has-shadow categorySlider"
        >
          {categories.map((category) => (
            <SwiperSlide key={category.id}>
              <div className="category-card single">
                <div className="box-img global-img">
                  <img src={category.imgSrc} alt={category.title} loading="lazy" />
                </div>
                <h3 className="box-title">
                  <Link to="/service">{category.title}</Link>
                </h3>
                <Link className="line-btn" to="/service">
                  See more
                </Link>
              </div>
            </SwiperSlide>
          ))}
          <div className="slider-controller w-100 justify-content-center">
            <div className="swiper-pagination" style={{maxWidth:"100%"}}></div>
          </div>
        </Swiper>

      </div>
    </section>
  );
};

export default CategoryOne;
