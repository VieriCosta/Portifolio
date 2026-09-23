import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollExperience = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    let frame = 0;

    const updateScroll = () => {
      const maxScroll = root.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      root.style.setProperty('--scroll-progress', `${Math.min(Math.max(progress, 0), 1) * 100}%`);
      root.style.setProperty('--scroll-offset', `${Math.max(window.scrollY * -0.045, -120)}px`);
      frame = 0;
    };

    const scheduleScrollUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScroll);
    };

    let observer: IntersectionObserver | undefined;

    if (!reducedMotion && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer?.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

      elements.forEach((element) => observer?.observe(element));
      root.classList.add('motion-ready');
    }

    updateScroll();
    window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
    window.addEventListener('resize', scheduleScrollUpdate);

    return () => {
      observer?.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleScrollUpdate);
      window.removeEventListener('resize', scheduleScrollUpdate);
      root.classList.remove('motion-ready');
    };
  }, [pathname]);

  return <div className="scroll-progress" aria-hidden="true" />;
};

export default ScrollExperience;
