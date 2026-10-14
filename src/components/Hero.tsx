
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
          <div className="hero-entrance inline-flex items-center gap-2 rounded-full border border-cyan-200/30 bg-cyan-200/10 px-4 py-2 text-sm font-medium text-cyan-100 shadow-[0_0_24px_rgba(34,211,238,0.18)] backdrop-blur-xl">
            <Sparkles size={16} className="text-fuchsia-200" />
            {language === 'pt' ? 'Código, produto e soluções reais' : 'Code, product and real solutions'}
          </div>

          <div className="space-y-3">
            <p className="text-lg font-light text-cyan-50/80 md:text-xl animate-fade-in">
              {t('greeting')}
            </p>
            <h1 className="text-5xl font-black leading-tight md:text-7xl lg:text-8xl animate-fade-in delay-300">
              <span className="holo-text">Vieri Costa</span>
            </h1>
          </div>

          <h2 className="text-2xl font-semibold text-fuchsia-100 md:text-3xl lg:text-4xl animate-fade-in delay-500">
            {t('role')}
          </h2>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-cyan-50/70 md:text-xl lg:mx-0 animate-fade-in delay-700">
            {t('description')}
          </p>

          <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
            {['React', 'Spring Boot', 'APIs', language === 'pt' ? 'Automações' : 'Automation'].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-fuchsia-200/25 bg-fuchsia-300/10 px-4 py-2 text-sm font-medium text-fuchsia-50 shadow-[0_0_20px_rgba(217,70,239,0.12)]"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="flex flex-col items-center w-full gap-4 pt-2 sm:flex-row sm:flex-wrap lg:justify-start animate-fade-in delay-1000">
            <button type="button" onClick={() => scrollToSection('contact')} className="neon-button w-full px-8 py-4 sm:w-auto">
              <Mail size={20} />
              {t('contact')}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-fuchsia-200/35 bg-white/[0.06] px-8 py-4 font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-fuchsia-200/70 hover:bg-fuchsia-300/15 hover:shadow-[0_0_30px_rgba(240,171,252,0.28)]"
            >
              <Rocket size={20} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              {t('projects')}
            </button>
            <a
              href="/Vieri_Costa_Curriculo.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-amber-200/35 bg-amber-200/10 px-8 py-4 font-semibold text-amber-50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-100/70 hover:bg-amber-200/20 hover:shadow-[0_0_30px_rgba(253,224,71,0.25)]"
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
                className="group rounded-full border border-cyan-200/25 bg-white/[0.07] p-3 text-cyan-50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200/70 hover:bg-cyan-200/15 hover:shadow-[0_0_24px_rgba(103,232,249,0.28)]"
                aria-label={label}
                style={{ animationDelay: `${1400 + index * 200}ms` }}
              >
                <Icon size={24} className="transition-transform duration-300 group-hover:rotate-12" />
              </a>
            ))}
          </div>
        </div>

        <div className="order-2 flex min-w-0 justify-center">
          <div className="cyber-card hero-portrait group relative w-full max-w-[17rem] rounded-[2rem] sm:max-w-sm p-5">
            <div className="absolute right-0 top-8 z-20 rounded-full border border-amber-200/30 bg-[#120f23]/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-amber-100 shadow-[0_0_30px_rgba(253,224,71,0.2)] sm:-right-8">
              <span className="status-dot mr-2 inline-block h-2 w-2 rounded-full bg-emerald-300" />
              {language === 'pt' ? 'disponível' : 'available'}
            </div>
            <div className="absolute left-0 bottom-20 rounded-full border border-cyan-200/30 bg-cyan-200/10 p-3 text-cyan-100 shadow-[0_0_30px_rgba(103,232,249,0.22)]">
              <Cpu size={24} />
            </div>
            <div className="relative mx-auto aspect-square max-w-[19rem] overflow-hidden rounded-[1.5rem] border border-cyan-200/35 bg-cyan-200/10 shadow-[0_0_55px_rgba(34,211,238,0.22)]">
            <img
              src="/fotoperfil.jpeg"
              alt="Vieri Costa"
              width={304}
              height={304}
              fetchPriority="high"
                className="h-full w-full object-cover grayscale-[8%] saturate-125 transition-transform duration-500 group-hover:scale-105"
            />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#03020a]/92 to-transparent p-5 pt-20">
                <div className="flex items-center gap-2 text-left text-sm text-cyan-50/85">
                  <Terminal size={16} className="text-cyan-200" />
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
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.055] px-3 py-3">
                  <div className="text-xs font-semibold tracking-[0.2em] text-cyan-200/70">{number}</div>
                  <div className="font-bold text-white">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce md:block">
        <div className="flex h-12 w-7 justify-center rounded-full border-2 border-cyan-200/30 bg-cyan-200/5">
          <div className="mt-2 h-3 w-1 rounded-full bg-cyan-100/80 shadow-[0_0_14px_rgba(103,232,249,0.85)] animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
