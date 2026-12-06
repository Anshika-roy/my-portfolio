import { useState } from 'react';
import { CREATIVE_DATA } from '../../data/portfolio';
import { BotanicalFlower } from '../garden/BotanicalFlower';
import { SectionShell } from './SectionShell';
import './CreativeSection.css';

export function CreativeSection() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <SectionShell
      id="creative"
      eyebrow={CREATIVE_DATA.eyebrow}
      title={CREATIVE_DATA.title}
      subtitle={CREATIVE_DATA.subtitle}
    >
      <div className="foundation-grid">
        {CREATIVE_DATA.items.map((item) => (
          <article
            key={item.id}
            className="glass-panel creative-card reveal-item"
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className="creative-card__top">
              <span className="foundation-card__meta">{item.kind}</span>
              <BotanicalFlower
                variant={item.accent || 'lavender'}
                species="bellflower"
                size={36}
                bloomed={hoveredId === item.id}
              />
            </div>
            <h3 className="foundation-card__title">{item.title}</h3>
            <p>{item.description}</p>
            {item.tags?.length > 0 && (
              <div className="foundation-tags">
                {item.tags.map((tag) => (
                  <span key={tag} className="foundation-tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
