import { useEffect, useRef } from 'react';
import { gsap } from '../../utils/gsapConfig';
import { HERO_DATA } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './HeroSection.css';

/**
 * Full-screen 3D Flower Meadow entrance (Section 1).
 * Keeps HTML typography & CTA separate from the WebGL Three.js scene behind it.
 */
export function HeroSection() {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.85,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.hero-section__inner', {
        y: 24,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.to('.scroll-indicator', {
        opacity: 0,
        y: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '25% top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="entrance"
      ref={heroRef}
      className="hero-section"
      aria-labelledby="hero-heading"
    >
      <div className="container hero-section__inner">
        <span className="eyebrow hero-reveal">{HERO_DATA.eyebrow}</span>
        <h1 id="hero-heading" className="hero-section__title hero-reveal">
          <span className="hero-section__name">{HERO_DATA.name}</span>
          <span className="hero-section__headline">{HERO_DATA.headline}</span>
        </h1>
        <p className="hero-section__intro hero-reveal">{HERO_DATA.intro}</p>

        <div className="hero-section__actions hero-reveal">
          <a href="#about" className="hero-cta">
            <span>{HERO_DATA.ctaLabel}</span>
            <span className="hero-cta__arrow" aria-hidden="true">
              ↓
            </span>
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="scroll-indicator hero-reveal"
        aria-label="Scroll down to About Me"
      >
        <span className="scroll-indicator__label">Scroll to explore</span>
        <span className="scroll-indicator__line" aria-hidden="true" />
      </a>
    </section>
  );
}
