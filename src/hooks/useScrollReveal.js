import { useEffect } from 'react';
import { gsap } from '../utils/gsapConfig';
import { useReducedMotion } from './useReducedMotion';

/**
 * Triggers a gentle GSAP ScrollTrigger entrance animation when a section scrolls into view.
 * Automatically skips animation when the user prefers reduced motion.
 */
export function useScrollReveal(sectionRef) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const container = sectionRef.current;
    if (prefersReducedMotion || !container) return undefined;

    const ctx = gsap.context(() => {
      const header = container.querySelector('.section-header');
      const cards = container.querySelectorAll('.foundation-card, .reveal-item');

      if (header) {
        gsap.from(header, {
          y: 22,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: container,
            start: 'top 84%',
            once: true,
          },
        });
      }

      if (cards.length > 0) {
        gsap.from(cards, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: cards[0],
            start: 'top 86%',
            once: true,
          },
        });
      }
    }, container);

    return () => ctx.revert();
  }, [sectionRef, prefersReducedMotion]);
}
