import React from 'react'
import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
import ServicesSection from '../components/ServicesSection'
import WhyChooseUsSection from '../components/WhyChooseUsSection'
import PartnersCarousel from '../components/PartnersCarousel'
import CarouselSection from '../components/CarouselSection'

function Home() {
  return (
    <div>
      {/* Hero Section Component */}
      <HeroSection />
      
      {/* About Section Component */}
      <AboutSection />
      
      {/* Services Section Component */}
      <ServicesSection />
      
      {/* Why Choose Us Section Component */}
      <WhyChooseUsSection />
      
      {/* Partners Carousel Component */}
      <PartnersCarousel />
      
      {/* Carousel Section Component */}
      <CarouselSection />
    </div>
  )
}

export default Home
