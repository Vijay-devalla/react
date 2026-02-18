import React from 'react'
import HeaderOne from '../Components/Header/HeaderOne'
import BannerOne from '../Components/Banner/BannerOne'
import Booking from '../Components/Booking/Booking'
import CategoryOne from '../Components/Category/CategoryOne'
import DestinationOne from '../Components/Destination/DestinationOne'
import AboutOne from '../Components/About/AboutOne'
import GalleryOne from '../Components/Gallery/GalleryOne'
import CounterOne from '../Components/Counter/CounterOne'
import TestimonialOne from '../Components/Testimonials/TestimonialOne'
import BrandOne from '../Components/Brand/BrandOne'
import SaleOne from '../Components/Sale/SaleOne'
import ContactOne from '../Components/Contact/ContactOne'
import BlogOne from '../Components/Blog/BlogOne'
import FooterOne from '../Components/Footer/FooterOne'
import ScrollToTop from '../Components/ScrollToTop'
import FloatingWhatsApp from '../Components/FloatingWhatsApp/FloatingWhatsApp'
import FloatingSupport from '../Components/FloatingSupport/FloatingSupport'


function HomeOne() {
    return (
        <div>
            <HeaderOne />
            <BannerOne />
            <Booking />
            <CategoryOne />
            <DestinationOne />
            
            <AboutOne />
            <SaleOne />
            <GalleryOne />
            <CounterOne />
            <TestimonialOne />
            <BrandOne className="space-bottom"/>
            <ContactOne />
            <BlogOne />
               
            <FooterOne />
            <ScrollToTop />
            <FloatingWhatsApp />
            <FloatingSupport />
        </div>
    )
}

export default HomeOne
