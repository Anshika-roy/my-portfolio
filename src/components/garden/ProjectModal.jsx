import { useEffect, useRef } from 'react';
import { ProjectEmblem } from './ProjectEmblem';
import './ProjectModal.css';

function getStatusVariant(status) {
  if (status === 'Live Demo') return 'live';
  if (status === 'Ongoing') return 'ongoing';
  if (status === 'Prototype') return 'prototype';
  return 'muted';
}

/**
 * Accessible modal overlay revealing structured project details:
 * Overview, Problem, Solution, Architecture, Verified Features, Stack, Status & Links.
 */
export function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const overview = project.shortDescription || project.summary;
  const features = project.verifiedFeatures || project.highlights || [];
  const stack = project.techStack || project.tags || [];
  const hasLinks = Boolean(project.githubUrl || project.demoUrl);
  const statusVariant = getStatusVariant(project.projectStatus);

  return (
    <div
      className="project-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="glass-panel project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="project-modal__close"
          onClick={onClose}
          aria-label="Close project details"
        >
          &times;
        </button>

        <div className="project-modal__header">
          <div className="project-modal__flower" aria-hidden="true">
            <ProjectEmblem
              projectId={project.id}
              variant={project.petalColor}
              size={48}
              active
            />
          </div>
          <div className="project-modal__title-wrap">
            <div className="project-modal__meta-top">
              <span className="eyebrow">Botanical Project Dossier</span>
              {project.projectStatus && (
                <span className={`project-modal__status project-modal__status--${statusVariant}`}>
                  {project.projectStatus}
                </span>
              )}
            </div>
            <h3 id="project-modal-title" className="project-modal__title">
              {project.title}
            </h3>
          </div>
        </div>

        {/* 1. Project Overview */}
        {overview && (
          <section className="project-modal__section" aria-label="Project Overview">
            <h4 className="project-modal__section-heading">Project Overview</h4>
            <p className="project-modal__details">{overview}</p>
          </section>
        )}

        <div className="project-modal__divider" aria-hidden="true">
          <span />
          <em>✦</em>
          <span />
        </div>

        {/* 2. Problem & 3. Solution */}
        {(project.problem || project.solution) && (
          <div className="project-modal__pair">
            {project.problem && (
              <section className="project-modal__section" aria-label="Problem">
                <h4 className="project-modal__section-heading">Problem</h4>
                <p className="project-modal__text">{project.problem}</p>
              </section>
            )}
            {project.solution && (
              <section className="project-modal__section" aria-label="Solution">
                <h4 className="project-modal__section-heading">Solution</h4>
                <p className="project-modal__text">{project.solution}</p>
              </section>
            )}
          </div>
        )}

        {/* 4. Architecture */}
        {project.architecture && (
          <section className="project-modal__section" aria-label="Architecture">
            <h4 className="project-modal__section-heading">Architecture</h4>
            <p className="project-modal__text">{project.architecture}</p>
          </section>
        )}

        {/* Optional Verified Screenshot Only If Provided */}
        {project.screenshot && (
          <div className="project-modal__media">
            <img src={project.screenshot} alt={`${project.title} preview`} />
          </div>
        )}

        {/* 5. Verified Features & Disclosures */}
        {features.length > 0 && (
          <section className="project-modal__section" aria-label="Verified Features">
            <h4 className="project-modal__section-heading">Verified Features</h4>
            <ul className="project-modal__highlights">
              {features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {project.disclosures?.length > 0 && (
          <section className="project-modal__disclosure" aria-label="Scope and verification notes">
            <h4 className="project-modal__section-heading">Scope &amp; Verification Notes</h4>
            <ul className="project-modal__disclosure-list">
              {project.disclosures.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>
        )}

        {/* 6. Technology Stack */}
        {stack.length > 0 && (
          <section className="project-modal__section" aria-label="Technology Stack">
            <h4 className="project-modal__section-heading">Technology Stack</h4>
            <div className="foundation-tags">
              {stack.map((tag) => (
                <span key={tag} className="foundation-tag">
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* 7. Status & 8. Verified Links */}
        <div className="project-modal__footer">
          {project.projectStatus && (
            <div className="project-modal__status-row">
              <span className="project-modal__status-label">Status</span>
              <span className={`project-modal__status project-modal__status--${statusVariant}`}>
                {project.projectStatus}
              </span>
            </div>
          )}

          {hasLinks && (
            <div className="project-modal__links">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-modal__btn"
                >
                  GitHub Repository ↗
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target={project.demoUrl.startsWith('#') ? undefined : '_blank'}
                  rel={project.demoUrl.startsWith('#') ? undefined : 'noreferrer'}
                  onClick={project.demoUrl.startsWith('#') ? onClose : undefined}
                  className="project-modal__btn project-modal__btn--primary"
                >
                  Live Demo ↗
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
