import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import DisciplinesSection from '../components/DisciplinesSection';
import CoachesSection from '../components/CoachesSection';
import HowItWorks from '../components/HowItWorks';
import StatsSection from '../components/StatsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div id="top" className="bg-[#0A0A0F] min-h-screen text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <DisciplinesSection />
        <CoachesSection />
        <HowItWorks />
        <StatsSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
