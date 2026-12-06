import { useEffect, useMemo, useRef, useState } from 'react';
import { EXPERIENCE_DATA } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { gsap } from '../../utils/gsapConfig';
import { WoodlandTree } from '../garden/WoodlandTree';
import { SectionShell } from './SectionShell';
import './ExperienceSection.css';

/**
 * Section 4: Experience — The Living Woodland Timeline.
 * Features an asymmetric ancient woodland tree on the left paired with
 * an interactive Chronicle Panel on the right.
 */
export function ExperienceSection() {
  const realItems = EXPERIENCE_DATA.items || [];
  const isDormant = realItems.length === 0;
  const { emptyState } = EXPERIENCE_DATA;

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [hoveredId, setHoveredId] = useState(null);

  const visibleNodes = useMemo(() => {
    if (isDormant) return emptyState.dormantBranches;
    if (categoryFilter === 'All') return realItems;
    return realItems.filter((item) => item.category === categoryFilter);
  }, [isDormant, emptyState.dormantBranches, realItems, categoryFilter]);

  const [activeId, setActiveId] = useState(
    () => visibleNodes[0]?.id || null
  );

  const activeNode =
    visibleNodes.find((item) => item.id === activeId) ||
    visibleNodes[0] ||
    null;

  const categories = useMemo(() => {
    if (isDormant) return [];
    const unique = Array.from(new Set(realItems.map((item) => item.category)));
    return ['All', ...unique];
  }, [isDormant, realItems]);

  const bodyRef = useRef(null);
  const cardRef = useRef(null);
  const hasMountedCardRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  // Scroll-triggered tree & branch conduit growth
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

      tl.fromTo(
        '.woodland-tree__trunk-vine',
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 0.95, ease: 'power2.out' }
      )
        .fromTo(
          '.woodland-tree__branch-vine',
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: 'power2.out',
          },
          '-=0.45'
        )
        .from(
          '.woodland-bud',
          {
            scale: 0.45,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(1.6)',
            clearProps: 'transform,opacity',
          },
          '-=0.4'
        )
        .from(
          '.woodland-chronicle',
          {
            x: 20,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.15
        );
    }, container);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Subtle fade transition when switching active branch or dormant seed
  useEffect(() => {
    if (!hasMountedCardRef.current) {
      hasMountedCardRef.current = true;
      return undefined;
    }

    if (prefersReducedMotion || !cardRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0.45, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.34,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }, cardRef);

    return () => ctx.revert();
  }, [activeNode?.id, prefersReducedMotion]);

  const handleSelectNode = (node) => {
    setActiveId(node.id);
  };

  const activeIndex = visibleNodes.findIndex((n) => n.id === activeNode?.id);

  const handleStep = (delta) => {
    if (visibleNodes.length === 0) return;
    const nextIdx =
      (activeIndex + delta + visibleNodes.length) % visibleNodes.length;
    setActiveId(visibleNodes[nextIdx].id);
  };

  return (
    <SectionShell
      id="experience"
      eyebrow={EXPERIENCE_DATA.eyebrow}
      title={EXPERIENCE_DATA.title}
      subtitle={EXPERIENCE_DATA.subtitle}
    >
      <div ref={bodyRef} className="experience-woodland">
        {/* Category Filters (visible when real experience entries exist) */}
        {!isDormant && categories.length > 1 && (
          <div
            className="experience-filters"
            role="tablist"
            aria-label="Filter experience by category"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={categoryFilter === cat}
                className={`experience-filter-chip ${
                  categoryFilter === cat ? 'is-active' : ''
                }`}
                onClick={() => {
                  setCategoryFilter(cat);
                  const nextList =
                    cat === 'All'
                      ? realItems
                      : realItems.filter((item) => item.category === cat);
                  setActiveId(nextList[0]?.id || null);
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="experience-split">
          {/* Left Centerpiece: Illustrated Living Woodland Tree */}
          <div className="experience-tree-col">
            <WoodlandTree
              nodes={visibleNodes}
              activeId={activeNode?.id}
              hoveredId={hoveredId}
              isDormant={isDormant}
              onSelect={handleSelectNode}
              onHover={setHoveredId}
              reducedMotion={prefersReducedMotion}
            />
          </div>

          {/* Right: Editorial Chronicle / Seed Panel */}
          <aside
            className="glass-panel woodland-chronicle"
            aria-live="polite"
            aria-label="Selected woodland milestone details"
          >
            {isDormant ? (
              <div className="woodland-chronicle__inner">
                <div className="woodland-chronicle__top">
                  <span className="woodland-seed-badge">{emptyState.badge}</span>
                </div>

                <h3 className="woodland-chronicle__headline">
                  {emptyState.headline}
                </h3>
                <p className="woodland-chronicle__intro">
                  {emptyState.description}
                </p>

                {/* Branch Bud Selector Pills */}
                <div
                  className="woodland-branch-tabs"
                  role="tablist"
                  aria-label="Inspect future growth branches"
                >
                  {visibleNodes.map((seed) => {
                    const active = seed.id === activeNode?.id;
                    return (
                      <button
                        key={seed.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`woodland-branch-tab ${
                          active ? 'is-active' : ''
                        }`}
                        onClick={() => handleSelectNode(seed)}
                        onMouseEnter={() => setHoveredId(seed.id)}
                        onMouseLeave={() => setHoveredId(null)}
                      >
                        {seed.category}
                      </button>
                    );
                  })}
                </div>

                {/* Active Dormant Bud Preview */}
                {activeNode && (
                  <div ref={cardRef} className="woodland-seed-card">
                    <div className="woodland-seed-card__meta">
                      <span className="foundation-card__meta">
                        Dormant Branch &middot; {activeNode.category}
                      </span>
                      <span className="woodland-seed-card__status">
                        Open to Grow
                      </span>
                    </div>
                    <h4 className="woodland-seed-card__title">
                      {activeNode.label}
                    </h4>
                    <p className="woodland-seed-card__summary">
                      {activeNode.summary}
                    </p>
                  </div>
                )}

                <div className="woodland-chronicle__footer">
                  <a href={emptyState.ctaHref} className="woodland-cta">
                    <span>{emptyState.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            ) : (
              activeNode && (
                <div ref={cardRef} className="woodland-chronicle__inner">
                  <div className="woodland-chronicle__top">
                    <span className="woodland-seed-badge">
                      {activeNode.category}
                    </span>
                    {activeNode.period && (
                      <span className="foundation-card__meta">
                        {activeNode.period}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="woodland-chronicle__headline">
                      {activeNode.role}
                    </h3>
                    {activeNode.organization && (
                      <p className="woodland-chronicle__org">
                        {activeNode.organization}
                      </p>
                    )}
                  </div>

                  <p className="woodland-chronicle__intro">
                    {activeNode.summary}
                  </p>

                  {activeNode.highlights?.length > 0 && (
                    <ul className="woodland-chronicle__highlights">
                      {activeNode.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {visibleNodes.length > 1 && (
                    <div className="woodland-chronicle__nav">
                      <button
                        type="button"
                        className="woodland-nav-btn"
                        onClick={() => handleStep(-1)}
                      >
                        ← Previous Branch
                      </button>
                      <span className="foundation-card__meta">
                        {String(activeIndex + 1).padStart(2, '0')} /{' '}
                        {String(visibleNodes.length).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        className="woodland-nav-btn"
                        onClick={() => handleStep(1)}
                      >
                        Next Branch →
                      </button>
                    </div>
                  )}
                </div>
              )
            )}
          </aside>
        </div>
      </div>
    </SectionShell>
  );
}
