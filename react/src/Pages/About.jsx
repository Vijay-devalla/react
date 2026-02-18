import React from 'react'
import HeaderOne from '../Components/Header/HeaderOne'
import Breadcrumb from '../Components/BreadCrumb/Breadcrumb'
import AboutOne from '../Components/About/AboutOne'
import AboutFour from '../Components/About/AboutFour'
import ElementSection from '../Components/Elements/ElementSection'
import TestimonialOne from '../Components/Testimonials/TestimonialOne'
import BrandOne from '../Components/Brand/BrandOne'
import GalleryThree from '../Components/Gallery/GalleryThree'
import FooterThree from '../Components/Footer/FooterThree'
import ScrollToTop from '../Components/ScrollToTop'

function About() {
    return (
        <>
            <HeaderOne />
            <Breadcrumb
                title="About Us"
            />
            <AboutFour /> 
            <AboutOne />
                        
            <ElementSection />           
            <TestimonialOne />
            <BrandOne/>
            <GalleryThree />
            <FooterThree />
            <ScrollToTop />
        </>
    )
}

export default About
