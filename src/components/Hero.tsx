
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Mail, Github, Linkedin, Rocket, Cpu, Sparkles, Terminal, FileDown } from 'lucide-react';

const Hero = () => {
  const { t, language } = useLanguage();
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);

    if (!section) {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      section.scrollIntoView();
      window.history.replaceState(null, '', `/#${sectionId}`);
      return;
    }

    const startY = window.scrollY;
    const targetY = section.getBoundingClientRect().top + window.scrollY;
    const distance = targetY - startY;
    const duration = 650;
    const startTime = performance.now();
    const easeOutCubic = (progress: number) => 1 - Math.pow(1 - progress, 3);

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      window.scrollTo(0, startY + distance * easeOutCubic(progress));

      if (progress < 1) {
        window.requestAnimationFrame(animate);
      }
    };

    animate(startTime + 16);
    window.history.replaceState(null, '', `/#${sectionId}`);
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-24">
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="order-1 min-w-0 space-y-8 text-center lg:text-left">
          <div className="hero-entrance section-badge">
            <Sparkles size={16} className="text-primary" />
            {language === 'pt' ? 'Código, produto e soluções reais' : 'Code, product and real solutions'}
          </div>

          <div className="space-y-3">
            <p className="text-lg font-light text-muted-foreground md:text-xl animate-fade-in">
              {t('greeting')}
            </p>
            <h1 className="text-5xl font-black leading-tight md:text-7xl lg:text-8xl animate-fade-in delay-300">
              <span className="section-title">Vieri Costa</span>
            </h1>
          </div>

          <h2 className="text-2xl font-semibold text-foreground md:text-3xl lg:text-4xl animate-fade-in delay-500">
            {t('role')}
          </h2>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl lg:mx-0 animate-fade-in delay-700">
            {t('description')}
          </p>

          <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
            {['React', 'Spring Boot', 'APIs', language === 'pt' ? 'Automações' : 'Automation'].map((skill) => (
              <span
                key={skill}
                className="skill-tag"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="flex flex-col items-center w-full gap-4 pt-2 sm:flex-row sm:flex-wrap lg:justify-start animate-fade-in delay-1000">
            <button type="button" onClick={() => scrollToSection('contact')} className="button-primary w-full px-8 py-4 sm:w-auto">
              <Mail size={20} />
              {t('contact')}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="button-secondary group w-full sm:w-auto"
            >
              <Rocket size={20} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              {t('projects')}
            </button>
            <a
              href="/Vieri_Costa_Curriculo.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary group w-full sm:w-auto"
            >
              <FileDown size={20} className="transition-transform duration-300 group-hover:translate-y-1" />
              {language === 'pt' ? 'Currículo' : 'Resume'}
            </a>
          </div>

          <div className="flex justify-center gap-4 pt-2 lg:justify-start animate-fade-in delay-1200">
            {[
              { icon: Github, href: "https://github.com/VieriCosta/", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com/in/vieri-costa/", label: "LinkedIn" },
              { icon: Mail, href: "mailto:viericostayt@gmail.com", label: "Email" }
            ].map(({ icon: Icon, href, label }, index) => (
              <a
                key={label}
                href={href}
                className="icon-button group"
                aria-label={label}
                style={{ animationDelay: `${1400 + index * 200}ms` }}
              >
                <Icon size={24} className="transition-transform duration-300 group-hover:rotate-12" />
              </a>
            ))}
          </div>
        </div>

        <div className="order-2 flex min-w-0 justify-center">
          <div className="portfolio-card hero-portrait group relative w-full max-w-[17rem] rounded-[2rem] sm:max-w-sm p-5">
            <div className="absolute right-4 top-8 z-20 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              <span className="status-dot mr-2 inline-block h-2 w-2 rounded-full bg-primary" />
              {language === 'pt' ? 'disponível' : 'available'}
            </div>
            <div className="absolute left-0 bottom-20 rounded-full border border-border bg-secondary p-3 text-primary">
              <Cpu size={24} />
            </div>
            <div className="relative mx-auto aspect-square max-w-[19rem] overflow-hidden rounded-[1.5rem] border border-border bg-secondary">
            <img
              src="/fotoperfil.jpeg"
              alt="Vieri Costa"
              width={304}
              height={304}
              fetchPriority="high"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 to-transparent p-5 pt-20">
                <div className="flex items-center gap-2 text-left text-sm text-muted-foreground">
                  <Terminal size={16} className="text-primary" />
                  building_full_stack.exe
                </div>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              {[
                ['01', 'React'],
                ['02', 'Java'],
                ['03', 'APIs'],
              ].map(([number, label]) => (
                <div key={label} className="rounded-2xl border border-border bg-secondary px-3 py-3">
                  <div className="text-xs font-semibold tracking-[0.2em] text-primary">{number}</div>
                  <div className="font-bold text-foreground">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce md:block">
        <div className="flex h-12 w-7 justify-center rounded-full border-2 border-border bg-secondary">
          <div className="mt-2 h-3 w-1 rounded-full bg-muted-foreground animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
