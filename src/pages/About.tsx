
import React from 'react';
import { LanguageProvider } from '../contexts/LanguageContext';
import LanguageToggle from '../components/LanguageToggle';
import AboutContent from '../components/AboutContent';
import Navigation from '../components/Navigation';
import FuturisticBackdrop from '../components/FuturisticBackdrop';

const About = () => {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen overflow-hidden">
        <FuturisticBackdrop />
        <LanguageToggle />
        <Navigation />
        <AboutContent />
      </div>
    </LanguageProvider>
  );
};

export default About;
