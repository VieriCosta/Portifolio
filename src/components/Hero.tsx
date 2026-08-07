
import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Mail, Github, Linkedin, Download } from 'lucide-react';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#1f1f1f_0%,#0b0b0b_42%,#000_100%)] transition-all duration-1000"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-white/20"></div>
        <div className="absolute inset-x-0 bottom-0 h-px bg-white/10"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Profile Image */}
        <div className="mb-8 flex justify-center">
          <div className="relative group">
            <div className="absolute -inset-3 rounded-full border border-white/20 bg-white/5 blur-sm opacity-80 transition-opacity duration-300 group-hover:opacity-100"></div>
            <img
              src="/fotoperfil.jpeg"
              alt="Vieri Costa"
              className="relative w-48 h-48 md:w-56 md:h-56 rounded-full object-cover border-4 border-white/20 shadow-2xl shadow-black/60 grayscale-[12%] group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-white/80 text-lg md:text-xl font-light animate-fade-in">
              {t('greeting')}
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white animate-fade-in delay-300">
              <span className="text-white">
                Vieri Costa
              </span>
            </h1>
          </div>

          <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white/85 animate-fade-in delay-500">
            {t('role')}
          </h2>

          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed animate-fade-in delay-700">
            {t('description')}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8 animate-fade-in delay-1000">
            <Link 
              to="/contact"
              className="group px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-neutral-200 transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center gap-2"
            >
              <Mail size={20} className="group-hover:rotate-12 transition-transform duration-300" />
              {t('contact')}
            </Link>
            <Link 
              to="/projects"
              className="group px-8 py-4 bg-transparent border-2 border-white/25 text-white font-semibold rounded-full hover:bg-white/10 hover:border-white/60 transition-all duration-300 hover:scale-105 flex items-center gap-2"
            >
              <Download size={20} className="group-hover:translate-y-1 transition-transform duration-300" />
              {t('projects')}
            </Link>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mt-8 animate-fade-in delay-1200">
            {[
              { icon: Github, href: "https://github.com/VieriCosta/", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com/in/vieri-costa-de-oliveira/", label: "LinkedIn" },
              { icon: Mail, href: "viericostayt@gmail.com", label: "Email" }
            ].map(({ icon: Icon, href, label }, index) => (
              <a
                key={label}
                href={href}
                className="group p-3 rounded-full bg-white/[0.06] hover:bg-white/15 border border-white/15 hover:border-white/50 transition-all duration-300 hover:scale-110"
                aria-label={label}
                style={{ animationDelay: `${1400 + index * 200}ms` }}
              >
                <Icon 
                  size={24} 
                  className="text-white/80 group-hover:text-white transition-colors duration-300 group-hover:rotate-12" 
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
