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
    <header className="fixed top-5 left-1/2 z-50 w-[720px] max-w-[95vw] -translate-x-1/2 rounded-[32px] border border-[rgba(255,255,255,0.3)] bg-[rgba(255,255,255,0.35)] px-3 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[15px] [-webkit-backdrop-filter:blur(15px)] sm:rounded-[50px]">
      <div className="flex justify-end sm:hidden">
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((current) => !current)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/35 text-[#171717] transition-colors duration-300 hover:bg-white/60"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span className="sr-only">Toggle navigation</span>
          <span className="flex flex-col gap-1.5">
            <span
              className={`block h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                isMobileMenuOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded-full bg-current transition-opacity duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                isMobileMenuOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>

      <nav className="hidden w-full flex-wrap items-center justify-center gap-2 sm:flex">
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

      {isMobileMenuOpen ? (
        <nav id="mobile-navigation" className="mt-3 flex flex-col gap-2 border-t border-black/10 pt-3 sm:hidden">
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
      ) : null}
    </header>
  );
};

export default Header;
