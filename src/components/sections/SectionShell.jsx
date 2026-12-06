import { useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Butterfly } from '../garden/Butterfly';
import './SectionShell.css';

/**
 * Shared layout wrapper for garden sections (Sections 2–6).
 * Applies consistent headings, a subtle botanical divider, optional floating butterfly,
 * and GSAP ScrollTrigger entrance reveals.
 */
export function SectionShell({
  id,
  eyebrow,
  title,
  subtitle,
  butterflyAccent,
  children,
}) {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="section-block"
      aria-labelledby={`${id}-heading`}
    >
      <div className="container section-shell__container">
        <div className="section-divider" aria-hidden="true">
          <span className="section-divider__line" />
          <span className="section-divider__spark">✦</span>
          <span className="section-divider__line" />
        </div>

        {butterflyAccent && (
          <div className="section-butterfly" aria-hidden="true">
            <Butterfly accent={butterflyAccent} size={38} slow />
          </div>
        )}

        <header className="section-header">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h2 id={`${id}-heading`} className="section-header__title">
            {title}
          </h2>
          {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
        </header>

        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}
