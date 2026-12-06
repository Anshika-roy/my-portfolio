import { useEffect, useMemo, useRef, useState } from 'react';
import { ACHIEVEMENTS_DATA } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { gsap } from '../../utils/gsapConfig';
import { VaultChamber, VaultRelicIcon } from '../garden/VaultChamber';
import { SectionShell } from './SectionShell';
import './AchievementsSection.css';

/**
 * Section 7: Achievements — The Enchanted Trophy Vault (Sunken Botanical Reliquary).
 * 62/38 asymmetric arched vault centerpiece paired with a Vault Lectern Inspector.
 */
export function AchievementsSection() {
  const realItems = ACHIEVEMENTS_DATA.items || [];
  const isDormant = realItems.length === 0;
  const { emptyState } = ACHIEVEMENTS_DATA;

  const vaultItems = isDormant ? emptyState.niches : realItems;

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [activeId, setActiveId] = useState(() => vaultItems[0]?.id || null);
  const [hoveredId, setHoveredId] = useState(null);

  const categories = useMemo(() => {
    if (isDormant) return [];
    const unique = new Set(realItems.map((item) => item.category).filter(Boolean));
    return ['All', ...Array.from(unique)];
  }, [isDormant, realItems]);

  const matchingIds = useMemo(() => {
    if (isDormant || categoryFilter === 'All') return null;
    const set = new Set();
    vaultItems.forEach((item) => {
      if (item.category === categoryFilter) set.add(item.id);
    });
    return set;
  }, [isDormant, vaultItems, categoryFilter]);

  const activeIndex = Math.max(
    0,
    vaultItems.findIndex((item) => item.id === activeId)
  );
  const activeItem = vaultItems[activeIndex] || vaultItems[0] || null;

  const bodyRef = useRef(null);
  const plaqueRef = useRef(null);
  const hasMountedPlaqueRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  // Scroll-triggered sanctuary reveal
  useEffect(() => {
    const container = bodyRef.current;
    if (!container || prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 78%',
          once: true,
        },
      });

      tl.from('.vault-stage', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
        .from(
          '.vault-pedestal',
          {
            scale: 0.8,
            opacity: 0,
            duration: 0.48,
            stagger: 0.09,
            ease: 'back.out(1.4)',
            clearProps: 'transform,opacity',
          },
          '-=0.4'
        )
        .from(
          '.vault-lectern',
          {
            x: 18,
            opacity: 0,
            duration: 0.68,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.16
        );
    }, container);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Smooth lectern plaque update when switching pedestals
  useEffect(() => {
    if (!hasMountedPlaqueRef.current) {
      hasMountedPlaqueRef.current = true;
      return undefined;
    }

    if (prefersReducedMotion || !plaqueRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        plaqueRef.current,
        { opacity: 0.45, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.34,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }, plaqueRef);

    return () => ctx.revert();
  }, [activeItem?.id, prefersReducedMotion]);

  const handleSelectItem = (item) => {
    setActiveId(item.id);
  };

  const handleStep = (delta) => {
    if (vaultItems.length === 0) return;
    const nextIdx = (activeIndex + delta + vaultItems.length) % vaultItems.length;
    setActiveId(vaultItems[nextIdx].id);
  };

  return (
    <SectionShell
      id="achievements"
      eyebrow={ACHIEVEMENTS_DATA.eyebrow}
      title={ACHIEVEMENTS_DATA.title}
      subtitle={ACHIEVEMENTS_DATA.subtitle}
    >
      <div className="vault-sanctuary" ref={bodyRef}>
        {categories.length > 2 && (
          <div className="vault-filters" role="group" aria-label="Filter milestones by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`vault-filter-chip ${categoryFilter === cat ? 'is-active' : ''}`}
                aria-pressed={categoryFilter === cat}
                onClick={() => {
                  setCategoryFilter(cat);
                  if (cat !== 'All') {
                    const firstMatch = vaultItems.find((item) => item.category === cat);
                    if (firstMatch) setActiveId(firstMatch.id);
                  }
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="vault-layout">
          <div className="vault-chamber-col">
            <VaultChamber
              items={vaultItems}
              activeId={activeItem?.id}
              hoveredId={hoveredId}
              matchingIds={matchingIds}
              isDormant={isDormant}
              onSelect={handleSelectItem}
              onHover={setHoveredId}
              reducedMotion={prefersReducedMotion}
            />
          </div>

          <aside className="glass-panel vault-lectern" aria-label="Vault relic lectern">
            <div className="vault-lectern__inner">
              <div className="vault-lectern__header">
                <span className="vault-badge">
                  {isDormant
                    ? emptyState.badge
                    : `${realItems.length} Verified Milestone${realItems.length === 1 ? '' : 's'}`}
                </span>
                <h3 className="vault-lectern__title">
                  {isDormant ? emptyState.headline : 'Curated Chamber Honors'}
                </h3>
                <p className="vault-lectern__desc">
                  {isDormant
                    ? emptyState.description
                    : 'Select any illuminated cloche inside the reliquary to inspect details and verification.'}
                </p>
              </div>

              {activeItem && (
                <div className="vault-plaque" ref={plaqueRef} aria-live="polite">
                  <div className="vault-plaque__top">
                    <span className="vault-plaque__crest" aria-hidden="true">
                      <VaultRelicIcon
                        relic={activeItem.relic}
                        accent={activeItem.accent}
                        size={34}
                      />
                    </span>
                    <div className="vault-plaque__meta">
                      <span className="vault-plaque__disclaimer">
                        {isDormant
                          ? 'Illustrative Niche · Not a Logged Achievement'
                          : [activeItem.category, activeItem.year].filter(Boolean).join(' · ')}
                      </span>
                      <span className="vault-plaque__index">
                        {String(activeIndex + 1).padStart(2, '0')} /{' '}
                        {String(vaultItems.length).padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  <h4 className="vault-plaque__title">{activeItem.title}</h4>

                  {!isDormant && activeItem.issuer && (
                    <span className="vault-plaque__issuer">{activeItem.issuer}</span>
                  )}

                  <p className="vault-plaque__summary">{activeItem.summary}</p>

                  {isDormant && activeItem.criteria && (
                    <div className="vault-plaque__criteria">
                      <span className="vault-plaque__criteria-label">Chamber Scope</span>
                      <span className="vault-plaque__criteria-text">{activeItem.criteria}</span>
                    </div>
                  )}

                  {!isDormant && activeItem.highlights?.length > 0 && (
                    <ul className="vault-plaque__highlights">
                      {activeItem.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              <div className="vault-lectern__footer">
                <div className="vault-stepper" role="group" aria-label="Step through vault pedestals">
                  <button
                    type="button"
                    className="vault-step-btn"
                    aria-label="Previous relic niche"
                    onClick={() => handleStep(-1)}
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    className="vault-step-btn"
                    aria-label="Next relic niche"
                    onClick={() => handleStep(1)}
                  >
                    Next →
                  </button>
                </div>

                {!isDormant && activeItem?.proofUrl ? (
                  <a
                    href={activeItem.proofUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="vault-cta"
                  >
                    View Profile ↗
                  </a>
                ) : (
                  <a href="#contact" className="vault-cta">
                    Get in Touch →
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>

        {/* Certifications Ledger Shelf */}
        {ACHIEVEMENTS_DATA.certifications?.length > 0 && (
          <div
            className="glass-panel vault-certs"
            aria-label="Certifications listed on resume"
          >
            <div className="vault-certs__header">
              <div className="vault-certs__heading">
                <span className="foundation-card__meta">Credentials Archive</span>
                <h3 className="vault-certs__title">
                  Certifications &amp; Specialized Training
                </h3>
              </div>
              <span className="vault-certs__count">
                {ACHIEVEMENTS_DATA.certifications.length} Completed
              </span>
            </div>
            <ul className="vault-certs__grid">
              {ACHIEVEMENTS_DATA.certifications.map((cert) => (
                <li key={cert} className="vault-cert-pill">
                  <span className="vault-cert-pill__dot" aria-hidden="true" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </SectionShell>
  );
}
