import { useEffect, useMemo, useRef, useState } from 'react';
import { SKILLS_DATA } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { gsap, ScrollTrigger } from '../../utils/gsapConfig';
import { BotanicalFlower } from '../garden/BotanicalFlower';
import { CelestialOrbital } from '../garden/CelestialOrbital';
import { SkillBloom } from '../garden/SkillBloom';
import { TechIcon } from '../garden/TechIcons';
import { SectionShell } from './SectionShell';
import './SkillsSection.css';

function getShortRingLabel(label) {
  const parts = label.split('·');
  return parts.length > 1 ? parts[1].trim() : label;
}

/**
 * Section 3: Skills — The Celestial Greenhouse.
 * Desktop features the 3D Botanical Orrery with a polished toggle to the
 * categorized Botanical Archive; tablet/mobile uses the responsive Botanical Archive grid.
 */
export function SkillsSection() {
  const [viewMode, setViewMode] = useState('orrery');
  const [activeRingFilter, setActiveRingFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);

  const sectionBodyRef = useRef(null);
  const viewStageRef = useRef(null);
  const hasMountedRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const selectedSkill = useMemo(
    () => SKILLS_DATA.items.find((item) => item.id === selectedId) || null,
    [selectedId]
  );

  const selectedRing = useMemo(
    () =>
      selectedSkill
        ? SKILLS_DATA.rings.find((ring) => ring.id === selectedSkill.ring)
        : null,
    [selectedSkill]
  );

  const totalCatalogSkills = useMemo(
    () => SKILLS_DATA.categories.reduce((sum, group) => sum + group.items.length, 0),
    []
  );

  const ringCategories = useMemo(
    () => [
      { id: 'all', label: 'All', count: SKILLS_DATA.items.length },
      ...SKILLS_DATA.rings.map((ring) => ({
        id: ring.id,
        label: getShortRingLabel(ring.label),
        count: SKILLS_DATA.items.filter((item) => item.ring === ring.id).length,
      })),
    ],
    []
  );

  const filteredSkills = useMemo(() => {
    if (activeRingFilter === 'all') return SKILLS_DATA.items;
    return SKILLS_DATA.items.filter((item) => item.ring === activeRingFilter);
  }, [activeRingFilter]);

  // Initial ScrollTrigger entrance
  useEffect(() => {
    const container = sectionBodyRef.current;
    if (!container) return undefined;

    const refreshId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    if (prefersReducedMotion) {
      return () => window.cancelAnimationFrame(refreshId);
    }

    const ctx = gsap.context(() => {
      gsap.from('.skills-stage-entrance', {
        y: 22,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: container,
          start: 'top 82%',
          once: true,
        },
      });
    }, container);

    return () => {
      window.cancelAnimationFrame(refreshId);
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  // Polished transition when toggling between 3D Orrery and Botanical Archive
  useEffect(() => {
    const refreshId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return () => window.cancelAnimationFrame(refreshId);
    }

    if (prefersReducedMotion || !viewStageRef.current) {
      return () => window.cancelAnimationFrame(refreshId);
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        viewStageRef.current,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.42,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }, viewStageRef);

    return () => {
      window.cancelAnimationFrame(refreshId);
      ctx.revert();
    };
  }, [viewMode, activeRingFilter, prefersReducedMotion]);

  const handleSelectSkill = (skill) => {
    setSelectedId((prev) => (prev === skill.id ? null : skill.id));
  };

  return (
    <SectionShell
      id="skills"
      eyebrow={SKILLS_DATA.eyebrow}
      title={SKILLS_DATA.title}
      subtitle={SKILLS_DATA.subtitle}
    >
      <div ref={sectionBodyRef} className="skills-greenhouse">
        {/* Desktop View Switcher */}
        <div className="skills-toolbar skills-stage-entrance">
          <div
            className="skills-view-toggle"
            role="tablist"
            aria-label="Skills visualization mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'orrery'}
              className={`skills-view-toggle__btn ${
                viewMode === 'orrery' ? 'is-active' : ''
              }`}
              onClick={() => setViewMode('orrery')}
            >
              3D Orrery
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'archive'}
              className={`skills-view-toggle__btn ${
                viewMode === 'archive' ? 'is-active' : ''
              }`}
              onClick={() => setViewMode('archive')}
            >
              Botanical Archive ({SKILLS_DATA.items.length})
            </button>
          </div>
        </div>

        <div ref={viewStageRef} className="skills-stage-entrance">
          {/* Desktop 3D Orrery View */}
          {viewMode === 'orrery' && (
            <div className="skills-orrery-layout">
              <CelestialOrbital
                skills={SKILLS_DATA.items}
                rings={SKILLS_DATA.rings}
                selectedId={selectedId}
                hoveredId={hoveredId}
                onSelect={handleSelectSkill}
                onHover={setHoveredId}
                reducedMotion={prefersReducedMotion}
              />

              {/* Specimen Inspector Dock */}
              <div
                className="glass-panel orrery-inspector"
                aria-live="polite"
                aria-label="Selected skill details"
              >
                {selectedSkill ? (
                  <div className="orrery-inspector__active">
                    <div className="orrery-inspector__flower" aria-hidden="true">
                      <BotanicalFlower
                        variant={selectedSkill.accent}
                        species={selectedSkill.species}
                        size={48}
                        bloomed
                      />
                    </div>

                    <div className="orrery-inspector__copy">
                      <div className="orrery-inspector__meta-row">
                        <span className="foundation-card__meta">
                          {selectedRing?.label || selectedSkill.category}
                        </span>
                        <button
                          type="button"
                          className="orrery-inspector__clear"
                          onClick={() => setSelectedId(null)}
                        >
                          Clear selection
                        </button>
                      </div>

                      <h3 className="orrery-inspector__title">
                        <span
                          className={`orrery-accent--${selectedSkill.accent}`}
                        >
                          <TechIcon id={selectedSkill.id} size={20} />
                        </span>
                        <span>{selectedSkill.name}</span>
                        <span className="orrery-inspector__category">
                          &middot; {selectedSkill.category}
                        </span>
                      </h3>

                      <p className="orrery-inspector__summary">
                        {selectedSkill.summary}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="orrery-inspector__prompt">
                    <p>
                      Hover any orbiting craft to preview it in the luminous core,
                      or click a medallion to inspect its details:
                    </p>
                    <div className="orrery-inspector__pills">
                      {SKILLS_DATA.items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className="greenhouse-pill"
                          onClick={() => setSelectedId(item.id)}
                          onMouseEnter={() => setHoveredId(item.id)}
                          onMouseLeave={() => setHoveredId(null)}
                        >
                          {item.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Categorized Botanical Archive (Desktop toggle + always shown on mobile <= 820px) */}
          <div
            className={`skills-archive ${
              viewMode === 'archive' ? 'is-desktop-visible' : ''
            }`}
          >
            <div
              className="skills-filter-bar"
              role="tablist"
              aria-label="Filter skills by ring category"
            >
              {ringCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeRingFilter === cat.id}
                  className={`skills-filter-tab ${
                    activeRingFilter === cat.id ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveRingFilter(cat.id)}
                >
                  <span>{cat.label}</span>
                  <span className="skills-filter-tab__count">{cat.count}</span>
                </button>
              ))}
            </div>

            <div className="skills-archive-grid">
              {filteredSkills.map((skill) => (
                <SkillBloom
                  key={skill.id}
                  skill={skill}
                  isSelected={skill.id === selectedId}
                  onSelect={handleSelectSkill}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Complete 6-Category Resume Inventory */}
        {SKILLS_DATA.categories?.length > 0 && (
          <div
            className="glass-panel skills-catalog skills-stage-entrance"
            aria-label="Technical skills organized by category"
          >
            <div className="skills-catalog__header">
              <span className="foundation-card__meta">Complete Stack Index</span>
              <span className="skills-catalog__count">
                {SKILLS_DATA.categories.length} Categories &middot; {totalCatalogSkills} Skills
              </span>
            </div>
            <div className="skills-catalog__grid">
              {SKILLS_DATA.categories.map((group) => (
                <div key={group.id} className="skills-catalog__group">
                  <h3 className="skills-catalog__label">{group.label}</h3>
                  <div className="skills-catalog__tags">
                    {group.items.map((tech) => (
                      <span key={tech} className="foundation-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </SectionShell>
  );
}
