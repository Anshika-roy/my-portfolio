import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './ForestDepthTrail.css';

/**
 * Minimal desktop right-rail botanical depth trail showing journey progress
 * from Entrance (01) down to the Moonlit Lake (08).
 */
export function ForestDepthTrail() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState(NAV_LINKS[0]?.id || 'entrance');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setProgress(ratio);

      const viewportCenter = window.scrollY + window.innerHeight * 0.42;
      let currentId = NAV_LINKS[0]?.id || 'entrance';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= viewportCenter) {
          currentId = link.id;
        }
      }
      setActiveId(currentId);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <aside
      className={`forest-depth-trail ${prefersReducedMotion ? 'is-reduced' : ''}`}
      aria-label="Forest journey scroll depth"
    >
      <div className="forest-depth-trail__stem">
        <div
          className="forest-depth-trail__fill"
          style={{ height: `${Math.round(progress * 100)}%` }}
        />
        <span
          className="forest-depth-trail__firefly"
          style={{ top: `${Math.round(progress * 100)}%` }}
          aria-hidden="true"
        />
      </div>

      <ul className="forest-depth-trail__nodes">
        {NAV_LINKS.map((link, idx) => {
          const isActive = activeId === link.id;
          return (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`forest-depth-trail__link ${isActive ? 'is-active' : ''}`}
                aria-label={`Jump to ${link.label}`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className="forest-depth-trail__tooltip">{link.label}</span>
                <span className="forest-depth-trail__num">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
