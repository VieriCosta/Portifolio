
import React from 'react';
import { LanguageProvider } from '../contexts/LanguageContext';
import LanguageToggle from '../components/LanguageToggle';
import ContactForm from '../components/ContactForm';
import Navigation from '../components/Navigation';
import FuturisticBackdrop from '../components/FuturisticBackdrop';

const Contact = () => {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen overflow-hidden">
        <FuturisticBackdrop />
        <LanguageToggle />
        <Navigation />
        <ContactForm />
      </div>
    </LanguageProvider>
  );
};

export default Contact;
