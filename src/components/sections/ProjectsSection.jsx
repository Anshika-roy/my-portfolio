import { useEffect, useRef, useState } from 'react';
import { PROJECTS_DATA } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { gsap, ScrollTrigger } from '../../utils/gsapConfig';
import { ProjectDeck3D } from '../garden/ProjectDeck3D';
import { ProjectFlowerCard } from '../garden/ProjectFlowerCard';
import { ProjectModal } from '../garden/ProjectModal';
import { SectionShell } from './SectionShell';
import './ProjectsSection.css';

/**
 * Section 4: Projects — The 3D Blooming Meadow.
 * Desktop spotlights a centered 3D spatial deck with a refined compact dock below,
 * plus a smooth toggle to the Meadow Archive (reusing ProjectFlowerCard).
 * Tablet/mobile displays the clean Meadow Archive grid automatically.
 */
export function ProjectsSection() {
  const [viewMode, setViewMode] = useState('deck');
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  const sectionBodyRef = useRef(null);
  const viewStageRef = useRef(null);
  const hasMountedRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const projects = PROJECTS_DATA.items;
  const activeProject = projects[activeIndex] || projects[0];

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
      gsap.from('.projects-stage-entrance', {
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
  }, [viewMode, prefersReducedMotion]);

  return (
    <SectionShell
      id="projects"
      eyebrow={PROJECTS_DATA.eyebrow}
      title={PROJECTS_DATA.title}
      subtitle={PROJECTS_DATA.subtitle}
    >
      <div ref={sectionBodyRef} className="projects-meadow">
        {/* Desktop View Switcher */}
        <div className="projects-toolbar projects-stage-entrance">
          <div
            className="projects-view-toggle"
            role="tablist"
            aria-label="Projects view mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'deck'}
              className={`projects-view-toggle__btn ${
                viewMode === 'deck' ? 'is-active' : ''
              }`}
              onClick={() => setViewMode('deck')}
            >
              3D Deck
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'archive'}
              className={`projects-view-toggle__btn ${
                viewMode === 'archive' ? 'is-active' : ''
              }`}
              onClick={() => setViewMode('archive')}
            >
              Meadow Archive ({projects.length})
            </button>
          </div>
        </div>

        <div ref={viewStageRef} className="projects-stage-entrance">
          {/* Desktop Centered 3D Deck + Compact Details Dock */}
          {viewMode === 'deck' && activeProject && (
            <div className="projects-deck-layout">
              <ProjectDeck3D
                projects={projects}
                activeIndex={activeIndex}
                onChangeIndex={setActiveIndex}
                onInspect={setSelectedProject}
                reducedMotion={prefersReducedMotion}
              />

              <aside
                className="glass-panel project-spotlight-dock"
                aria-live="polite"
                aria-label="Active project summary"
              >
                <div className="project-spotlight-dock__info">
                  <div className="project-spotlight-dock__meta">
                    <span className="foundation-card__meta">
                      Artifact {String(activeIndex + 1).padStart(2, '0')} of{' '}
                      {String(projects.length).padStart(2, '0')}
                    </span>
                    {activeProject.projectStatus && (
                      <span className="project-status-badge">
                        {activeProject.projectStatus}
                      </span>
                    )}
                    <h3 className="project-spotlight-dock__title">
                      {activeProject.title}
                    </h3>
                  </div>
                  <p className="project-spotlight-dock__summary">
                    {activeProject.shortDescription || activeProject.summary}
                  </p>
                </div>

                <div className="project-spotlight-dock__actions">
                  <button
                    type="button"
                    className="project-dock-btn project-dock-btn--primary"
                    onClick={() => setSelectedProject(activeProject)}
                  >
                    Open Project Details
                  </button>

                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-dock-btn"
                    >
                      GitHub
                    </a>
                  )}

                  {activeProject.demoUrl && (
                    <a
                      href={activeProject.demoUrl}
                      target={
                        activeProject.demoUrl.startsWith('#')
                          ? undefined
                          : '_blank'
                      }
                      rel={
                        activeProject.demoUrl.startsWith('#')
                          ? undefined
                          : 'noreferrer'
                      }
                      className="project-dock-btn"
                    >
                      Live Preview
                    </a>
                  )}
                </div>
              </aside>
            </div>
          )}

          {/* Meadow Archive Grid (Desktop toggle + Mobile/Tablet default) */}
          <div
            className={`projects-archive-grid ${
              viewMode === 'archive' ? 'is-desktop-visible' : ''
            }`}
          >
            {projects.map((project) => (
              <ProjectFlowerCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </SectionShell>
  );
}
