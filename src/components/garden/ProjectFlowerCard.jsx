import { useState } from 'react';
import { ProjectEmblem } from './ProjectEmblem';
import './ProjectFlowerCard.css';

/**
 * Interactive project card crowned by a hover-blooming botanical flower.
 * Clicking opens the expanded ProjectModal with full details and links.
 */
export function ProjectFlowerCard({ project, onSelect }) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      className="glass-panel project-flower-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        type="button"
        className="project-flower-card__trigger"
        onClick={() => onSelect(project)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={`Open details for ${project.title}`}
      >
        <div className="project-flower-card__bloom" aria-hidden="true">
          <ProjectEmblem
            projectId={project.id}
            variant={project.petalColor}
            size={64}
            active={hovered}
          />
        </div>

        <h3 className="project-flower-card__title">{project.title}</h3>
        <p className="project-flower-card__summary">
          {project.shortDescription || project.summary}
        </p>

        <div className="foundation-tags">
          {(project.tags || project.techStack || []).slice(0, 4).map((tag) => (
            <span key={tag} className="foundation-tag">
              {tag}
            </span>
          ))}
        </div>

        <span className="project-flower-card__cta">
          Explore bloom <span aria-hidden="true">→</span>
        </span>
      </button>
    </article>
  );
}
