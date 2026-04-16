'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const developerChars = Array.from('Developer');
const nameChars = Array.from('Lee Na Hyun');
const heroWordClass = 'text-[clamp(2.9rem,13vw,5rem)] sm:text-[clamp(4.5rem,12vw,11rem)]';

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power2.out' } });

      timeline
        .set('.hero-word', { opacity: 1 })
        .fromTo(
          '.hero-word-developer .hero-char',
          { opacity: 0, yPercent: 18, filter: 'blur(8px)' },
          {
            opacity: 1,
            yPercent: 0,
            filter: 'blur(0px)',
            duration: 0.9,
            stagger: 0.045,
          }
        )
        .fromTo(
          '.hero-word-developer .hero-sheen',
          { scaleX: 0, opacity: 0.5 },
          { scaleX: 1, opacity: 0, duration: 1.05, ease: 'power1.inOut' },
          0
        )
        .fromTo(
          '.hero-word-name .hero-char',
          { opacity: 0, yPercent: 20, filter: 'blur(9px)' },
          {
            opacity: 1,
            yPercent: 0,
            filter: 'blur(0px)',
            duration: 1,
            stagger: 0.05,
          },
          '-=0.35'
        )
        .fromTo(
          '.hero-word-name .hero-sheen',
          { scaleX: 0, opacity: 0.45 },
          { scaleX: 1, opacity: 0, duration: 1.1, ease: 'power1.inOut' },
          '-=0.95'
        );
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="flex h-screen w-full scroll-mt-32 items-end justify-start overflow-hidden bg-[#EFECE3] px-6 py-10 sm:px-10 lg:px-20"
    >
      <div className="flex max-w-full flex-col items-start justify-end pb-10">
        <p
          className={`hero-word hero-word-developer relative mb-15 max-w-full font-(family-name:--font-resolide-serif) font-bold leading-[0.92] italic text-[#8FABD4] opacity-0 ${heroWordClass}`}
          aria-label="Developer"
        >
          <span className="hero-sheen bg-[#8FABD4]/18" />
          {developerChars.map((char, index) => (
            <span
              key={`${char}-${index}`}
              className={`hero-char${char === ' ' ? ' hero-char-space' : ''}`}
              aria-hidden="true"
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </p>
        <p
          className={`hero-word hero-word-name relative max-w-full font-(family-name:--font-resolide-serif) font-bold leading-[0.92] text-[#171717] opacity-0 ${heroWordClass}`}
          aria-label="Lee Na Hyun"
        >
          <span className="hero-sheen bg-[#171717]/10" />
          {nameChars.map((char, index) => (
            <span
              key={`${char}-${index}`}
              className={`hero-char${char === ' ' ? ' hero-char-space' : ''}`}
              aria-hidden="true"
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
