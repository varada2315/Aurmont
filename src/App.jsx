import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BrandPartners from './components/BrandPartners';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import IndustrySection from './components/IndustrySection';
import ProcessSection from './components/ProcessSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="main-wrapper">
        <HeroSection />
        <BrandPartners />
        <AboutSection />
        <ServicesSection />
        <IndustrySection />
        <ProcessSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
