
import React from 'react';
import { LanguageProvider } from '../contexts/LanguageContext';
import Hero from '../components/Hero';
import LanguageToggle from '../components/LanguageToggle';
import Navigation from '../components/Navigation';
import FuturisticBackdrop from '../components/FuturisticBackdrop';
import AboutContent from '../components/AboutContent';
import ProfessionalTimeline from '../components/ProfessionalTimeline';
import ProjectsList from '../components/ProjectsList';
import ContactForm from '../components/ContactForm';

const Index = () => {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen overflow-hidden">
        <FuturisticBackdrop />
        <LanguageToggle />
        <Navigation />
        <section id="home">
          <Hero />
        </section>
        <section id="about" className="scroll-mt-16">
          <AboutContent />
        </section>
        <section id="timeline" className="scroll-mt-16">
          <ProfessionalTimeline />
        </section>
        <section id="projects" className="scroll-mt-16">
          <ProjectsList />
        </section>
        <section id="contact" className="scroll-mt-16">
          <ContactForm />
        </section>
      </div>
    </LanguageProvider>
  );
};

export default Index;
