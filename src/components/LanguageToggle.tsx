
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
      className="group fixed right-4 top-4 md:right-6 md:top-6 z-50 flex items-center gap-2 rounded-full border border-fuchsia-200/20 bg-[#050412]/70 px-4 py-3 shadow-[0_0_26px_rgba(217,70,239,0.14)] backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:border-fuchsia-200/60 hover:bg-fuchsia-300/15 hover:shadow-[0_0_28px_rgba(240,171,252,0.22)]"
      aria-label={language === 'pt' ? 'Switch to English' : 'Mudar para português'}
      title={language === 'pt' ? 'Switch to English' : 'Mudar para português'}
    >
      <Globe 
        className="text-fuchsia-50/80 transition-colors duration-300 group-hover:text-fuchsia-100"
        size={20} 
      />
      <span className="text-sm font-semibold text-fuchsia-50/80 transition-colors duration-300 group-hover:text-fuchsia-100">
        {language.toUpperCase()}
      </span>
    </button>
  );
};

export default LanguageToggle;
