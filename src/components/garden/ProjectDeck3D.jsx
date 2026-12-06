import { useRef } from 'react';
import { playBotanicalNote } from '../../utils/forestAudio';
import { ProjectEmblem } from './ProjectEmblem';
import './ProjectDeck3D.css';

function getSignedOffset(index, activeIndex, total) {
  let offset = index - activeIndex;
  if (total > 2) {
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;
  }
  return offset;
}

function getCardDepthStyle(offset, reducedMotion) {
  const abs = Math.abs(offset);

  if (offset === 0) {
    return {
      transform: reducedMotion
        ? 'translate3d(0px, 0px, 60px) scale(1.03)'
        : 'translate3d(0px, -4px, 90px) rotateY(-6deg) rotateX(3deg) scale(1.05)',
      opacity: 1,
      zIndex: 30,
      filter: 'brightness(1.05)',
      pointerEvents: 'auto',
    };
  }

  if (abs > 2) {
    return {
      transform: `translate3d(${offset * 240}px, -40px, -320px) scale(0.68)`,
      opacity: 0,
      zIndex: 5,
      filter: 'brightness(0.45) blur(3px)',
      pointerEvents: 'none',
    };
  }

  const dir = offset > 0 ? 1 : -1;
  const x = dir * (abs === 1 ? 255 : 410);
  const y = abs === 1 ? -14 : -28;
  const z = abs === 1 ? -125 : -245;
  const rotY = reducedMotion ? dir * -12 : dir * (abs === 1 ? -30 : -38);
  const rotX = reducedMotion ? 0 : 4;
  const scale = abs === 1 ? 0.88 : 0.76;
  const opacity = abs === 1 ? 0.84 : 0.54;
  const brightness = abs === 1 ? 0.78 : 0.56;
  const blur = abs === 1 ? 0.6 : 1.8;

  return {
    transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotY}deg) rotateX(${rotX}deg) scale(${scale})`,
    opacity,
    zIndex: 20 - abs * 5,
    filter: `brightness(${brightness}) blur(${blur}px)`,
    pointerEvents: 'auto',
  };
}

/**
 * Centered 3D spatial project deck ("The 3D Blooming Meadow").
 * Active card advances toward the viewer with a golden-green glow while
 * previous and upcoming artifacts fan symmetrically into the forest depth.
 */
export function ProjectDeck3D({
  projects,
  activeIndex,
  onChangeIndex,
  onInspect,
  reducedMotion = false,
}) {
  const touchStartX = useRef(null);
  const total = projects.length;

  const goPrev = () => {
    onChangeIndex((activeIndex - 1 + total) % total);
  };

  const goNext = () => {
    onChangeIndex((activeIndex + 1) % total);
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - event.changedTouches[0].clientX;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta > 0) goNext();
      else goPrev();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  return (
    <div
      className="project-deck-stage"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      role="region"
      aria-roledescription="3D project carousel"
      aria-label="Interactive 3D project deck"
      tabIndex={0}
    >
      {/* Ambient golden-green spotlight behind active artifact */}
      <div className="project-deck-glow" aria-hidden="true" />

      <div className="project-deck-perspective">
        <div className="project-deck-track">
          {projects.map((project, index) => {
            const offset = getSignedOffset(index, activeIndex, total);
            const isActive = offset === 0;
            const depthStyle = getCardDepthStyle(offset, reducedMotion);

            return (
              <div
                key={project.id}
                className={`project-deck-slot ${isActive ? 'is-active' : 'is-inactive'}`}
                style={depthStyle}
              >
                <button
                  type="button"
                  className={`project-deck-card project-deck-card--${project.petalColor} ${
                    isActive ? 'is-active' : ''
                  }`}
                  onClick={() => {
                    playBotanicalNote(project.petalColor || 'gold');
                    if (isActive) onInspect(project);
                    else onChangeIndex(index);
                  }}
                  aria-label={
                    isActive
                      ? `Open full details for ${project.title}`
                      : `Bring ${project.title} to front`
                  }
                >
                  <div className="project-deck-card__aura" aria-hidden="true" />

                  <div className="project-deck-card__top">
                    <span className="project-deck-card__index">
                      {String(index + 1).padStart(2, '0')} /{' '}
                      {String(total).padStart(2, '0')}
                    </span>
                    <span className="project-deck-card__status">
                      {project.projectStatus || (isActive ? 'Active Artifact' : 'Select to focus')}
                    </span>
                  </div>

                  <div className="project-deck-card__flower" aria-hidden="true">
                    <ProjectEmblem
                      projectId={project.id}
                      variant={project.petalColor}
                      size={56}
                      active={isActive}
                    />
                  </div>

                  <div className="project-deck-card__body">
                    <h3 className="project-deck-card__title">{project.title}</h3>
                    <p className="project-deck-card__summary">
                      {project.shortDescription || project.summary}
                    </p>
                  </div>

                  <div className="project-deck-card__footer">
                    <div className="project-deck-card__tags">
                      {(project.techStack || project.tags || []).slice(0, 2).map((tag) => (
                        <span key={tag} className="foundation-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="project-deck-card__hint">
                      {isActive ? 'Inspect ✦' : 'Focus →'}
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Integrated Navigation Controls */}
      <div className="project-deck-controls">
        <button
          type="button"
          className="project-deck-nav"
          onClick={goPrev}
          aria-label="Previous project"
        >
          ← Prev
        </button>

        <div className="project-deck-dots" role="tablist" aria-label="Select project">
          {projects.map((project, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show ${project.title}`}
                className={`project-deck-dot ${active ? 'is-active' : ''}`}
                onClick={() => onChangeIndex(index)}
              />
            );
          })}
        </div>

        <button
          type="button"
          className="project-deck-nav"
          onClick={goNext}
          aria-label="Next project"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
