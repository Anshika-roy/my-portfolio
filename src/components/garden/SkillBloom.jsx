import { useState } from 'react';
import { BotanicalFlower } from './BotanicalFlower';
import { TechIcon } from './TechIcons';
import './SkillBloom.css';

/**
 * Illustrated botanical skill card for mobile/tablet & accessible grid view.
 * Tapping reveals the skill craft summary cleanly without invented skill bars.
 */
export function SkillBloom({ skill, isSelected = false, onSelect }) {
  const [hovered, setHovered] = useState(false);

  const content = (
    <>
      <div className="skill-bloom__header">
        <div className="skill-bloom__flower" aria-hidden="true">
          <BotanicalFlower
            variant={skill.accent}
            species={skill.species || 'woodland'}
            size={44}
            bloomed={hovered || isSelected}
          />
        </div>

        <div className="skill-bloom__info">
          <span className="foundation-card__meta">{skill.category}</span>
          <h3 className="skill-bloom__name">
            <span className={`skill-bloom__icon skill-bloom__icon--${skill.accent}`}>
              <TechIcon id={skill.id} size={16} />
            </span>
            <span>{skill.name}</span>
          </h3>
        </div>
      </div>

      {isSelected && skill.summary && (
        <p className="skill-bloom__summary">{skill.summary}</p>
      )}
    </>
  );

  if (onSelect) {
    return (
      <article
        className={`glass-panel skill-bloom ${isSelected ? 'is-selected' : ''}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <button
          type="button"
          className="skill-bloom__trigger"
          onClick={() => onSelect(skill)}
          aria-expanded={isSelected}
        >
          {content}
        </button>
      </article>
    );
  }

  return (
    <article
      className="glass-panel skill-bloom"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {content}
    </article>
  );
}
