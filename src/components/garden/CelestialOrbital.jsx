import { useEffect, useRef } from 'react';
import { playBotanicalNote } from '../../utils/forestAudio';
import { BotanicalFlower } from './BotanicalFlower';
import { TechIcon } from './TechIcons';
import './CelestialOrbital.css';

// Distinct 3D inclinations create intersecting planetary paths with genuine Z-depth
const RING_CONFIG = [
  {
    id: 1,
    radius: 138,
    duration: '26s',
    reverse: false,
    tiltX: '68deg',
    tiltY: '-18deg',
  },
  {
    id: 2,
    radius: 192,
    duration: '34s',
    reverse: true,
    tiltX: '56deg',
    tiltY: '18deg',
  },
  {
    id: 3,
    radius: 248,
    duration: '44s',
    reverse: false,
    tiltX: '72deg',
    tiltY: '-7deg',
  },
  {
    id: 4,
    radius: 304,
    duration: '54s',
    reverse: true,
    tiltX: '52deg',
    tiltY: '13deg',
  },
];

/**
 * 3D Botanical Orrery ("The Celestial Greenhouse"):
 * - 4 tilted 3D orbital planes in CSS preserve-3d perspective
 * - Billboarded technology medallions stay upright & crisp as they orbit in 3D space
 * - Smooth pointer-driven 3D parallax tilt
 * - Central glowing focal core updates dynamically on hover & pinned selection
 */
export function CelestialOrbital({
  skills,
  rings,
  selectedId,
  hoveredId,
  onSelect,
  onHover,
  reducedMotion = false,
}) {
  const stageRef = useRef(null);
  const tiltRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const tiltEl = tiltRef.current;
    if (!stage || !tiltEl) return undefined;

    if (reducedMotion) {
      tiltEl.style.setProperty('--stage-tilt-x', '0deg');
      tiltEl.style.setProperty('--stage-tilt-y', '0deg');
      return undefined;
    }

    let rafId = null;
    const tilt = { targetX: 0, targetY: 0, x: 0, y: 0 };

    const tick = () => {
      tilt.x += (tilt.targetX - tilt.x) * 0.08;
      tilt.y += (tilt.targetY - tilt.y) * 0.08;

      tiltEl.style.setProperty('--stage-tilt-x', `${tilt.x.toFixed(2)}deg`);
      tiltEl.style.setProperty('--stage-tilt-y', `${tilt.y.toFixed(2)}deg`);

      if (
        Math.abs(tilt.targetX - tilt.x) > 0.02 ||
        Math.abs(tilt.targetY - tilt.y) > 0.02
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      tilt.targetY = nx * 8;
      tilt.targetX = -ny * 6;
      scheduleTick();
    };

    const handlePointerLeave = () => {
      tilt.targetX = 0;
      tilt.targetY = 0;
      scheduleTick();
    };

    stage.addEventListener('pointermove', handlePointerMove, { passive: true });
    stage.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      stage.removeEventListener('pointermove', handlePointerMove);
      stage.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [reducedMotion]);

  const activeSkill =
    skills.find((item) => item.id === (hoveredId || selectedId)) || null;
  const activeRing = activeSkill
    ? rings.find((r) => r.id === activeSkill.ring)
    : null;

  return (
    <div
      ref={stageRef}
      className={`orrery-scene ${reducedMotion ? 'is-reduced' : ''} ${
        hoveredId ? 'is-paused' : ''
      }`}
      role="group"
      aria-label="Interactive 3D orbital technology greenhouse"
    >
      {/* Ambient nebula & moonlight glow behind the 3D planes */}
      <div className="orrery-aura" aria-hidden="true" />

      <div ref={tiltRef} className="orrery-tilt-stage">
        {/* Central Luminous Focal Core (updates live on hover & pinned selection) */}
        <div
          className={`orrery-core ${activeSkill ? 'has-active' : ''}`}
          aria-live="polite"
        >
          <div className="orrery-core__ring" aria-hidden="true" />
          <div className="orrery-core__halo" aria-hidden="true" />

          {activeSkill ? (
            <div className="orrery-core__content">
              <div className="orrery-core__badge">
                <span
                  className={`orrery-core__icon orrery-accent--${activeSkill.accent}`}
                >
                  <TechIcon id={activeSkill.id} size={24} />
                </span>
              </div>
              <span className="orrery-core__eyebrow">
                {hoveredId ? 'Previewing' : activeRing?.label || activeSkill.category}
              </span>
              <strong className="orrery-core__title">{activeSkill.name}</strong>
              <span className="orrery-core__sub">{activeSkill.category}</span>
            </div>
          ) : (
            <div className="orrery-core__content">
              <div className="orrery-core__flower" aria-hidden="true">
                <BotanicalFlower
                  variant="gold"
                  species="woodland"
                  size={40}
                  bloomed
                />
              </div>
              <strong className="orrery-core__count">{skills.length}</strong>
              <span className="orrery-core__eyebrow">Botanical Crafts</span>
              <span className="orrery-core__sub">Hover or select an orbit</span>
            </div>
          )}
        </div>

        {/* Four Tilted 3D Orbital Paths */}
        {RING_CONFIG.map((ring) => {
          const ringSkills = skills.filter((item) => item.ring === ring.id);
          const isRingHighlighted = activeSkill?.ring === ring.id;

          return (
            <div
              key={ring.id}
              className={`orrery-ring-tilt orrery-ring-tilt--${ring.id} ${
                isRingHighlighted ? 'is-highlighted' : ''
              }`}
              style={{
                '--ring-size': `${ring.radius * 2}px`,
                '--ring-radius': `${ring.radius}px`,
                '--orbit-duration': ring.duration,
                '--ring-tilt-x': ring.tiltX,
                '--ring-tilt-y': ring.tiltY,
              }}
            >
              <div
                className={`orrery-ring-spin ${
                  ring.reverse ? 'is-reverse' : ''
                }`}
              >
                <div className="orrery-ring-track" aria-hidden="true" />

                {ringSkills.map((skill) => {
                  const isSelected = skill.id === selectedId;
                  const isHovered = skill.id === hoveredId;

                  return (
                    <div
                      key={skill.id}
                      className="orrery-arm"
                      style={{ '--node-angle': `${skill.angle}deg` }}
                    >
                      <div className="orrery-unrotate-angle">
                        <div
                          className={`orrery-unspin ${
                            ring.reverse ? 'is-reverse' : ''
                          }`}
                        >
                          <div className="orrery-untilt">
                            <button
                              type="button"
                              className={`orrery-node orrery-node--${skill.accent} ${
                                isSelected ? 'is-selected' : ''
                              } ${isHovered ? 'is-hovered' : ''}`}
                              onClick={() => {
                                playBotanicalNote(skill.accent || 'gold');
                                onSelect(skill);
                              }}
                              onMouseEnter={() => onHover(skill.id)}
                              onMouseLeave={() => onHover(null)}
                              onFocus={() => onHover(skill.id)}
                              onBlur={() => onHover(null)}
                              aria-pressed={isSelected}
                              aria-label={`${skill.name} — ${skill.category}`}
                            >
                              <span
                                className={`orrery-node__icon orrery-accent--${skill.accent}`}
                              >
                                <TechIcon id={skill.id} size={22} />
                              </span>
                              <span className="orrery-node__label">
                                {skill.name}
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
