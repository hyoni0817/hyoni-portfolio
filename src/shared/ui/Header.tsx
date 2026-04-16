'use client';

import { useEffect, useState } from 'react';
import { sections, type SectionId } from '@/shared/constants/sections';

const HEADER_OFFSET = 140;

const Header = () => {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const syncActiveSection = () => {
      const viewportBottom = window.scrollY + window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (viewportBottom >= documentHeight - 24) {
        setActiveSection('contact');
        return;
      }

      const scrollPosition = window.scrollY + HEADER_OFFSET;
      let currentSection: SectionId = 'home';

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (!element) {
          continue;
        }

        if (element.offsetTop <= scrollPosition) {
          currentSection = section.id;
        }
      }

      setActiveSection(currentSection);
    };

    syncActiveSection();
    window.addEventListener('scroll', syncActiveSection, { passive: true });
    window.addEventListener('resize', syncActiveSection);

    return () => {
      window.removeEventListener('scroll', syncActiveSection);
      window.removeEventListener('resize', syncActiveSection);
    };
  }, []);

  useEffect(() => {
    const closeMobileMenu = () => {
      if (window.innerWidth >= 640) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', closeMobileMenu);

    return () => {
      window.removeEventListener('resize', closeMobileMenu);
    };
  }, []);

  const handleSectionClick = (sectionId: SectionId) => {
    const section = document.getElementById(sectionId);
    if (!section) {
      return;
    }

    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${sectionId}`);
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-5 right-5 z-50 flex flex-col items-end sm:left-1/2 sm:right-auto sm:w-[720px] sm:max-w-[95vw] sm:-translate-x-1/2">
      <div className="flex justify-end sm:hidden">
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((current) => !current)}
          className="flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(255,255,255,0.3)] bg-[rgba(255,255,255,0.35)] text-[#171717] shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[15px] transition-colors duration-300 hover:bg-white/60 [-webkit-backdrop-filter:blur(15px)]"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span className="sr-only">Toggle navigation</span>
          <span className="flex flex-col gap-[5px]">
            <span
              className={`block h-[2.5px] w-7 rounded-full bg-current transition-transform duration-300 ${
                isMobileMenuOpen ? 'translate-y-[7px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[2.5px] w-7 rounded-full bg-current transition-opacity duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-[2.5px] w-7 rounded-full bg-current transition-transform duration-300 ${
                isMobileMenuOpen ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`absolute top-full right-0 mt-4 flex w-[min(280px,calc(100vw-2.5rem))] origin-top-right flex-col gap-2 rounded-[28px] border border-[rgba(255,255,255,0.3)] bg-[rgba(255,255,255,0.72)] p-3 shadow-[0_16px_50px_rgba(0,0,0,0.14)] backdrop-blur-[18px] transition-all duration-300 ease-out [-webkit-backdrop-filter:blur(18px)] sm:hidden ${
          isMobileMenuOpen
            ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none -translate-y-2 scale-95 opacity-0'
        }`}
      >
        {sections.map((section) => {
          const isActive = activeSection === section.id;

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => handleSectionClick(section.id)}
              className={`w-full rounded-2xl px-4 py-3 text-left font-(family-name:--font-seoul-namsan) text-base transition-all duration-300 ${
                isActive ? 'bg-[#171717] text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)]' : 'text-black/80 hover:bg-white/70'
              }`}
              aria-current={isActive ? 'true' : undefined}
            >
              {section.label}
            </button>
          );
        })}
      </nav>

      <nav className="hidden w-full flex-wrap items-center justify-center gap-2 rounded-[50px] border border-[rgba(255,255,255,0.3)] bg-[rgba(255,255,255,0.35)] px-3 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[15px] [-webkit-backdrop-filter:blur(15px)] sm:flex">
        {sections.map((section) => {
          const isActive = activeSection === section.id;

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => handleSectionClick(section.id)}
              className={`rounded-full px-4 py-2 font-(family-name:--font-seoul-namsan) text-sm transition-all duration-300 sm:px-5 sm:text-base ${
                isActive ? 'bg-[#171717] text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)]' : 'text-black/75 hover:bg-white/70'
              }`}
              aria-current={isActive ? 'true' : undefined}
            >
              {section.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};

export default Header;
