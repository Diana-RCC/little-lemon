import React from 'react';
import HeroSection from './HeroSection';
import HighlightsSection from './Highlights';
import TestimonialsSection from './Testimonials';
import AboutSection from './AboutSection';


const HomePage = ({ navigate }) => (
    <div className="home-main">
      <HeroSection navigate={navigate} />
      <HighlightsSection />
      <TestimonialsSection />
      <AboutSection />
    </div>
  );

  export default HomePage