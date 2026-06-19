import React from 'react';
import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import TestimonialsSection from '../components/TestimonialsSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const LandingPage = ({ onNavigate }) => {
  return (
    <>
      <Navigation onNavigate={onNavigate} />
      <main className="pt-xl">
        <HeroSection onNavigate={onNavigate} />
        <FeaturesSection />
        <TestimonialsSection />
        <CTASection onNavigate={onNavigate} />
      </main>
      <Footer />
    </>
  );
};

export default LandingPage;
