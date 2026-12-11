
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Globe } from 'lucide-react';

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'pt' ? 'en' : 'pt');
  };

  return (
    <button
      onClick={toggleLanguage}
      className="group fixed right-4 top-4 md:right-6 md:top-6 z-50 flex items-center gap-2 rounded-full border border-border bg-card/95 px-4 py-3 backdrop-blur-xl transition-all duration-300 hover:border-primary/50 hover:bg-secondary"
      aria-label={language === 'pt' ? 'Switch to English' : 'Mudar para português'}
      title={language === 'pt' ? 'Switch to English' : 'Mudar para português'}
    >
      <Globe 
        className="text-muted-foreground transition-colors duration-300 group-hover:text-primary"
        size={20} 
      />
      <span className="text-sm font-semibold text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
        {language.toUpperCase()}
      </span>
    </button>
  );
};

export default LanguageToggle;
