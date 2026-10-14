
import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { BriefcaseBusiness, Home, FolderOpen, Contact, User } from 'lucide-react';

const navItems = [
    { path: '/', icon: Home, key: 'home', sectionId: 'home' },
    { path: '/', icon: User, key: 'about', sectionId: 'about' },
    { path: '/', icon: BriefcaseBusiness, key: 'timeline', sectionId: 'timeline' },
    { path: '/', icon: FolderOpen, key: 'projects', sectionId: 'projects' },
    { path: '/', icon: Contact, key: 'contact', sectionId: 'contact' }
  ];

const Navigation = () => {
  const { t, language } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('home');
  const scrollAnimationRef = useRef<number>();


  const smoothScrollTo = (targetY: number, duration = 650) => {
    if (scrollAnimationRef.current) {
      window.cancelAnimationFrame(scrollAnimationRef.current);
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo(0, targetY);
      return;
    }

    const startY = window.scrollY;
    const distance = targetY - startY;
    const startTime = performance.now();
    const easeOutCubic = (progress: number) => 1 - Math.pow(1 - progress, 3);

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      window.scrollTo(0, startY + distance * easeOutCubic(progress));

      if (progress < 1) {
        scrollAnimationRef.current = window.requestAnimationFrame(animate);
      }
    };

    animate(startTime + 16);
  };

  useEffect(() => {
    if (location.pathname !== '/') {
      return;
    }

    const sectionIds = navItems.map((item) => item.sectionId);
    let ticking = false;
    const updateActiveSection = () => {
      const currentSection =
        sectionIds.find((sectionId) => {
          const section = document.getElementById(sectionId);
          if (!section) {
            return false;
          }

          const rect = section.getBoundingClientRect();
          return rect.top <= 180 && rect.bottom > 180;
        }) || 'home';

      setActiveSection(currentSection);
    };
    const requestActiveSectionUpdate = () => {
      if (ticking) {
        return;
      }

      ticking = true;
      window.requestAnimationFrame(() => {
        updateActiveSection();
        ticking = false;
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', requestActiveSectionUpdate, { passive: true });

    return () => window.removeEventListener('scroll', requestActiveSectionUpdate);
  }, [location.pathname]);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    setActiveSection(sectionId);

    if (section) {
      const targetY = section.getBoundingClientRect().top + window.scrollY;
      smoothScrollTo(targetY);
      window.history.replaceState(null, '', `/#${sectionId}`);
      return;
    }

    navigate(`/#${sectionId}`);
    window.setTimeout(() => {
      const nextSection = document.getElementById(sectionId);

      if (nextSection) {
        const targetY = nextSection.getBoundingClientRect().top + window.scrollY;
        smoothScrollTo(targetY);
      }
    }, 80);
  };

  return (
    <nav aria-label={language === 'pt' ? 'Navegação principal' : 'Main navigation'} className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-50 -translate-x-1/2 md:left-6 md:top-1/2 md:bottom-auto md:-translate-x-0 md:-translate-y-1/2">
      <div className="flex gap-2 rounded-full border border-cyan-200/20 bg-[#050412]/70 p-2 shadow-[0_0_35px_rgba(34,211,238,0.18)] backdrop-blur-xl md:flex-col">
        {navItems.map(({ path, icon: Icon, key, sectionId }) => (
          <Link
            key={sectionId}
            to={`/#${sectionId}`}
            onClick={(event) => {
              event.preventDefault();
              scrollToSection(sectionId);
            }}
            className={`group relative p-3 rounded-full border transition-all duration-300 hover:scale-110 ${
              activeSection === sectionId
                ? 'bg-cyan-200 text-slate-950 border-cyan-100 shadow-[0_0_22px_rgba(103,232,249,0.48)]'
                : 'bg-white/[0.06] text-cyan-50/70 border-white/10 hover:bg-fuchsia-300/15 hover:text-white hover:border-fuchsia-200/50 hover:shadow-[0_0_20px_rgba(240,171,252,0.2)]'
            }`}
            aria-label={t(key)}
            aria-current={activeSection === sectionId ? 'location' : undefined}
            title={t(key)}
          >
            <Icon size={20} />
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
