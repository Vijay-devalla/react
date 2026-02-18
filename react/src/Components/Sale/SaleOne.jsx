import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function SaleOne() {
    return (
        <section
            className="position-relative bg-smoke overflow-hidden space"
            id="service-sec"
            style={{ backgroundImage: "url('/assets/img/bg/bg_img_onee.webp')" }}
        >
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 offset-lg-3">
                        <div className="title-area text-center">
                            <span style={{color:"white"}} className="sub-title">Aica Events &amp; Themes</span>
                            <h2 style={{color:"white"}} className="sec-title">Choose Your Perfect Theme</h2>
                            <p style={{color:"white"}} className="sec-text">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="slider-area tour-slider">
                    <Swiper
                        modules={[Autoplay]}
                        spaceBetween={24}
                        slidesPerView={1}
                        loop={true}
                        breakpoints={{
                            576: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            992: { slidesPerView: 2 },
                            1200: { slidesPerView: 3 },
                        }}
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        className="th-slider has-shadow slider-drag-wrap"
                    >
                        <SwiperSlide>
                            <div className="tour-box style2 th-ani gsap-cursor">
                                <div className="tour-box_img global-img">
                                    <img src="/assets/img/tour/kerala_manduva_mandapam.webp" alt="" />
                                </div>
                                <div className="tour-content">
                                    <h3 className="box-title">
                                        <Link to="/">Kerala Manduva Theme</Link>
                                    </h3>
                                    <div className="tour-rating">
                                        <div
                                            className="star-rating"
                                            role="img"
                                            aria-label="Rated 5.00 out of 5"
                                        >
                                            <span style={{ width: "100%" }}>
                                                Rated
                                                <strong className="rating">5.00</strong> out of 5 based on{" "}
                                                <span className="rating">4.8</span>(4.8 Rating)
                                            </span>
                                        </div>
                                        <Link
                                            to="/"
                                            className="woocommerce-review-link"
                                        >
                                            (<span className="count">4.8</span>
                                            Rating)
                                        </Link>
                                    </div>
                                    <div className="tour-list">
                                        <ul>
                                            <li>
                                                Width<span>50 Ft</span>
                                            </li>
                                            <li>
                                                Height<span>10 Ft</span>
                                            </li>
                                            <li>
                                                Type<span>Wedding Theme</span>
                                            </li>
                                            
                                        </ul>
                                    </div>
                                    <div className="tour-action">
                                        {/* <h4 className="tour-box_price">
                                            <span className="currency">$980.00</span>/per day
                                        </h4> */}
                                        <Link to="/contact" className="th-btn style4 th-icon">
                                            Chat With Us
                                        </Link>
                                        <Link to="/contact" className="th-btn style4 th-icon">
                                            Get Quote
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="tour-box style2 th-ani gsap-cursor">
                                <div className="tour-box_img global-img">
                                    <img src="/assets/img/tour/Dome _of _Dreams.webp" alt="" />
                                </div>
                                <div className="tour-content">
                                    <h3 className="box-title">
                                        <Link to="/">Dome OF Dreams Theme</Link>
                                    </h3>
                                    <div className="tour-rating">
                                        <div
                                            className="star-rating"
                                            role="img"
                                            aria-label="Rated 5.00 out of 5"
                                        >
                                            <span style={{ width: "100%" }}>
                                                Rated
                                                <strong className="rating">5.00</strong> out of 5 based on{" "}
                                                <span className="rating">4.8</span>(4.8 Rating)
                                            </span>
                                        </div>
                                        <Link
                                            to="/"
                                            className="woocommerce-review-link"
                                        >
                                            (<span className="count">4.8</span>
                                            Rating)
                                        </Link>
                                    </div>
                                    <div className="tour-list">
                                        <ul>
                                            <li>
                                                Width<span>50Ft</span>
                                            </li>
                                            <li>
                                                Height<span>15Ft</span>
                                            </li>
                                            <li>
                                                Type<span>Wedding Theme</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="tour-action">
                                        {/* <h4 className="tour-box_price">
                                            <span className="currency">$980.00</span>/per day
                                        </h4> */}
                                        <Link to="/contact" className="th-btn style4 th-icon">
                                            Chat With Us
                                        </Link>
                                        <Link to="/contact" className="th-btn style4 th-icon">
                                            Get Quote
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="tour-box style2 th-ani gsap-cursor">
                                <div className="tour-box_img global-img">
                                    <img src="/assets/img/tour/swarna_mandapam.webp" alt="" />
                                </div>
                                <div className="tour-content">
                                    <h3 className="box-title">
                                        <Link to="/">Swarna Mandapam Theme</Link>
                                    </h3>
                                    <div className="tour-rating">
                                        <div
                                            className="star-rating"
                                            role="img"
                                            aria-label="Rated 5.00 out of 5"
                                        >
                                            <span style={{ width: "100%" }}>
                                                Rated
                                                <strong className="rating">5.00</strong> out of 5 based on{" "}
                                                <span className="rating">4.8</span>(4.8 Rating)
                                            </span>
                                        </div>
                                        <Link
                                            to="/"
                                            className="woocommerce-review-link"
                                        >
                                            (<span className="count">4.8</span>
                                            Rating)
                                        </Link>
                                    </div>
                                    <div className="tour-list">
                                        <ul>
                                            <li>
                                                Width<span>40 Ft</span>
                                            </li>
                                            <li>
                                                Height<span>12 Ft</span>
                                            </li>
                                            <li>
                                                Type<span>Wedding Theme</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="tour-action">
                                        {/* <h4 className="tour-box_price">
                                            <span className="currency">$980.00</span>/per day
                                        </h4> */}
                                        <Link to="/contact" className="th-btn style4 th-icon">
                                            Chat With Us
                                        </Link>
                                        <Link to="/contact" className="th-btn style4 th-icon">
                                            Get Quote
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="tour-box style2 th-ani gsap-cursor">
                                <div className="tour-box_img global-img">
                                    <img src="/assets/img/tour/carnival_theme.webp" alt="" />
                                </div>
                                <div className="tour-content">
                                    <h3 className="box-title">
                                        <Link to="/">Carnival Theme</Link>
                                    </h3>
                                    <div className="tour-rating">
                                        <div
                                            className="star-rating"
                                            role="img"
                                            aria-label="Rated 5.00 out of 5"
                                        >
                                            <span style={{ width: "100%" }}>
                                                Rated
                                                <strong className="rating">5.00</strong> out of 5 based on{" "}
                                                <span className="rating">4.8</span>(4.8 Rating)
                                            </span>
                                        </div>
                                        <Link
                                            to="/"
                                            className="woocommerce-review-link"
                                        >
                                            (<span className="count">4.8</span>
                                            Rating)
                                        </Link>
                                    </div>
                                    <div className="tour-list">
                                        <ul>
                                            <li>
                                                Width<span>30 Ft</span>
                                            </li>
                                            <li>
                                                Height<span>18 Ft</span>
                                            </li>
                                            <li>
                                                Type<span>Birthday</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="tour-action">
                                        {/* <h4 className="tour-box_price">
                                            <span className="currency">$980.00</span>/per day
                                        </h4> */}
                                        <Link to="/contact" className="th-btn style4 th-icon">
                                            Chat With Us
                                        </Link>
                                        <Link to="/contact" className="th-btn style4 th-icon">
                                            Get Quote
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="tour-box style2 th-ani gsap-cursor">
                                <div className="tour-box_img global-img">
                                    <img src="/assets/img/tour/circus _theme _party.webp" alt="" />
                                </div>
                                <div className="tour-content">
                                    <h3 className="box-title">
                                        <Link to="/">Circus Theme Party</Link>
                                    </h3>
                                    <div className="tour-rating">
                                        <div
                                            className="star-rating"
                                            role="img"
                                            aria-label="Rated 5.00 out of 5"
                                        >
                                            <span style={{ width: "100%" }}>
                                                Rated
                                                <strong className="rating">5.00</strong> out of 5 based on{" "}
                                                <span className="rating">4.8</span>(4.8 Rating)
                                            </span>
                                        </div>
                                        <Link
                                            to="/"
                                            className="woocommerce-review-link"
                                        >
                                            (<span className="count">4.8</span>
                                            Rating)
                                        </Link>
                                    </div>
                                    <div className="tour-list">
                                        <ul>
                                            <li>
                                                Width<span>30 Ft</span>
                                            </li>
                                            <li>
                                                Birthday<span>08</span>
                                            </li>
                                            <li>
                                                Type<span>Birthday</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="tour-action">
                                        {/* <h4 className="tour-box_price">
                                            <span className="currency">$980.00</span>/per day
                                        </h4> */}
                                        <Link to="/contact" className="th-btn style4 th-icon">
                                            Chat With Us
                                        </Link>
                                        <Link to="/contact" className="th-btn style4 th-icon">
                                            Get Quote
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="tour-box style2 th-ani gsap-cursor">
                                <div className="tour-box_img global-img">
                                    <img src="/assets/img/tour/candy_land_theme.webp" alt="" />
                                </div>
                                <div className="tour-content">
                                    <h3 className="box-title">
                                        <Link to="/">Candy Land Theme</Link>
                                    </h3>
                                    <div className="tour-rating">
                                        <div
                                            className="star-rating"
                                            role="img"
                                            aria-label="Rated 5.00 out of 5"
                                        >
                                            <span style={{ width: "100%" }}>
                                                Rated
                                                <strong className="rating">5.00</strong> out of 5 based on{" "}
                                                <span className="rating">4.8</span>(4.8 Rating)
                                            </span>
                                        </div>
                                        <Link
                                            to="/"
                                            className="woocommerce-review-link"
                                        >
                                            (<span className="count">4.8</span>
                                            Rating)
                                        </Link>
                                    </div>
                                    <div className="tour-list">
                                        <ul>
                                            <li>
                                                width<span>25 Ft</span>
                                            </li>
                                            <li>
                                                Height<span>12 Ft</span>
                                            </li>
                                            <li>
                                                Type<span>Birthday</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="tour-action">
                                        {/* <h4 className="tour-box_price">
                                            <span className="currency">$980.00</span>/per day
                                        </h4> */}
                                        <Link to="/contact" className="th-btn style4 th-icon">
                                            Chat With Us
                                        </Link>
                                        <Link to="/contact" className="th-btn style4 th-icon">
                                            Get Quote
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </div>
        </section>
    );
}

export default SaleOne;
