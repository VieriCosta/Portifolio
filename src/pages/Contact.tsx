
import React from 'react';
import { LanguageProvider } from '../contexts/LanguageContext';
import ThemeToggle from '../components/ThemeToggle';
import LanguageToggle from '../components/LanguageToggle';
import ContactForm from '../components/ContactForm';
import Navigation from '../components/Navigation';

const Contact = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,#1f1f1f_0%,#0b0b0b_42%,#000_100%)]">
        <ThemeToggle />
        <LanguageToggle />
        <Navigation />
        <ContactForm />
      </div>
    </LanguageProvider>
  );
};

export default Contact;
