import { useEffect, useMemo, useRef, useState } from 'react';
import { OPEN_SOURCE_DATA } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { gsap } from '../../utils/gsapConfig';
import { MyceliumNetwork } from '../garden/MyceliumNetwork';
import { SectionShell } from './SectionShell';
import './OpenSourceSection.css';

/**
 * Section 6: Open Source — The Enchanted Contribution Network.
 * 65/35 asymmetric subterranean mycelium network paired with a Repository / Focus Inspector.
 */
export function OpenSourceSection() {
  const realContributions = OPEN_SOURCE_DATA.contributions || [];
  const isDormant = realContributions.length === 0;
  const { emptyState } = OPEN_SOURCE_DATA;

  const nodes = isDormant ? emptyState.focusAreas : realContributions;

  const [languageFilter, setLanguageFilter] = useState('All');
  const [activeId, setActiveId] = useState(() => nodes[0]?.id || null);
  const [hoveredId, setHoveredId] = useState(null);

  const filterTags = useMemo(() => {
    const tagSet = new Set();
    nodes.forEach((node) => {
      if (node.language) tagSet.add(node.language);
      node.languages?.forEach((lang) => tagSet.add(lang));
    });
    return ['All', ...Array.from(tagSet)];
  }, [nodes]);

  const matchingIds = useMemo(() => {
    if (languageFilter === 'All') return null;
    const set = new Set();
    nodes.forEach((node) => {
      if (
        node.language === languageFilter ||
        node.languages?.includes(languageFilter)
      ) {
        set.add(node.id);
      }
    });
    return set;
  }, [nodes, languageFilter]);

  const activeNode =
    nodes.find((item) => item.id === activeId) || nodes[0] || null;

  const bodyRef = useRef(null);
  const panelDetailRef = useRef(null);
  const hasMountedDetailRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  // Scroll-triggered root network growth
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
        '.mycelium-root',
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power2.out',
        }
      )
        .from(
          '.mycelium-node',
          {
            scale: 0.65,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'back.out(1.5)',
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        )
        .from(
          '.oss-inspector',
          {
            x: 18,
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

  // Smooth transition when switching active node
  useEffect(() => {
    if (!hasMountedDetailRef.current) {
      hasMountedDetailRef.current = true;
      return undefined;
    }

    if (prefersReducedMotion || !panelDetailRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelDetailRef.current,
        { opacity: 0.45, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.34,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }, panelDetailRef);

    return () => ctx.revert();
  }, [activeNode?.id, prefersReducedMotion]);

  const handleSelectNode = (node) => {
    setActiveId(node.id);
  };

  return (
    <SectionShell
      id="open-source"
      eyebrow={OPEN_SOURCE_DATA.eyebrow}
      title={OPEN_SOURCE_DATA.title}
      subtitle={OPEN_SOURCE_DATA.subtitle}
    >
      <div ref={bodyRef} className="oss-ecosystem">
        {/* Language / Focus Filter Chips */}
        <div
          className="oss-filters"
          role="tablist"
          aria-label="Filter network nodes by technology"
        >
          {filterTags.map((tag) => (
            <button
              key={tag}
              type="button"
              role="tab"
              aria-selected={languageFilter === tag}
              className={`oss-filter-chip ${
                languageFilter === tag ? 'is-active' : ''
              }`}
              onClick={() => {
                setLanguageFilter(tag);
                if (tag !== 'All') {
                  const firstMatch = nodes.find(
                    (n) => n.language === tag || n.languages?.includes(tag)
                  );
                  if (firstMatch) setActiveId(firstMatch.id);
                }
              }}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* 65 / 35 Spatial Layout */}
        <div className="oss-layout">
          <div className="oss-network-col">
            <MyceliumNetwork
              nodes={nodes}
              activeId={activeNode?.id}
              hoveredId={hoveredId}
              matchingIds={matchingIds}
              isDormant={isDormant}
              onSelect={handleSelectNode}
              onHover={setHoveredId}
              reducedMotion={prefersReducedMotion}
            />
          </div>

          <aside
            className="glass-panel oss-inspector"
            aria-live="polite"
            aria-label="Open source node details"
          >
            {isDormant ? (
              <div className="oss-inspector__inner">
                <div className="oss-inspector__header">
                  <span className="oss-badge">{emptyState.badge}</span>
                  <h3 className="oss-inspector__title">
                    {emptyState.headline}
                  </h3>
                  <p className="oss-inspector__desc">
                    {emptyState.description}
                  </p>
                </div>

                {activeNode && (
                  <div ref={panelDetailRef} className="oss-node-card">
                    <span className="oss-node-card__disclaimer">
                      Illustrative Focus Area &middot; Not a Logged Repo
                    </span>
                    <h4 className="oss-node-card__title">{activeNode.label}</h4>
                    <p className="oss-node-card__summary">
                      {activeNode.summary}
                    </p>
                    {activeNode.languages?.length > 0 && (
                      <div className="foundation-tags">
                        {activeNode.languages.map((lang) => (
                          <span key={lang} className="foundation-tag">
                            {lang}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="oss-inspector__actions">
                  {OPEN_SOURCE_DATA.githubProfileUrl ? (
                    <a
                      href={OPEN_SOURCE_DATA.githubProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="oss-btn oss-btn--primary"
                    >
                      GitHub Profile
                    </a>
                  ) : (
                    <a href="#contact" className="oss-btn oss-btn--primary">
                      Collaborate on Open Source &rarr;
                    </a>
                  )}
                </div>
              </div>
            ) : (
              activeNode && (
                <div ref={panelDetailRef} className="oss-inspector__inner">
                  <div className="oss-inspector__header">
                    <span className="oss-badge">
                      {activeNode.category || 'Verified Contribution'}
                    </span>
                    <h3 className="oss-inspector__title">{activeNode.name}</h3>
                    {activeNode.commitsLabel && (
                      <span className="oss-inspector__commits">
                        {activeNode.commitsLabel}
                      </span>
                    )}
                    <p className="oss-inspector__desc">{activeNode.summary}</p>
                  </div>

                  {activeNode.verifiedContributions?.length > 0 && (
                    <ul className="oss-inspector__list">
                      {activeNode.verifiedContributions.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {(activeNode.languages?.length > 0 || activeNode.language) && (
                    <div className="foundation-tags">
                      {(activeNode.languages || [activeNode.language]).map((lang) => (
                        <span key={lang} className="foundation-tag">
                          {lang}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="oss-inspector__actions">
                    {activeNode.repoUrl && (
                      <a
                        href={activeNode.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="oss-btn oss-btn--primary"
                      >
                        View Repository ↗
                      </a>
                    )}
                    {activeNode.prUrl && (
                      <a
                        href={activeNode.prUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="oss-btn"
                      >
                        Verified PR ↗
                      </a>
                    )}
                    {OPEN_SOURCE_DATA.githubProfileUrl && (
                      <a
                        href={OPEN_SOURCE_DATA.githubProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="oss-btn"
                      >
                        GitHub Profile ↗
                      </a>
                    )}
                  </div>
                </div>
              )
            )}
          </aside>
        </div>
      </div>
    </SectionShell>
  );
}
