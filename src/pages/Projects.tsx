
import React from 'react';
import { LanguageProvider } from '../contexts/LanguageContext';
import LanguageToggle from '../components/LanguageToggle';
import ProjectsList from '../components/ProjectsList';
import Navigation from '../components/Navigation';
import FuturisticBackdrop from '../components/FuturisticBackdrop';

const Projects = () => {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen overflow-hidden">
        <FuturisticBackdrop />
        <LanguageToggle />
        <Navigation />
        <ProjectsList />
      </div>
    </LanguageProvider>
  );
};

export default Projects;
