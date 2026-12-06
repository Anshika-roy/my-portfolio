import { useEffect, useRef, useState } from 'react';
import { playBotanicalNote } from '../../utils/forestAudio';
import './VaultChamber.css';

/* Wide semicircular crescent inside viewBox 640x440 */
const DESKTOP_SLOTS = [
  { x: 112, y: 246, left: '17.5%', top: '55.9%' },
  { x: 248, y: 198, left: '38.75%', top: '45%' },
  { x: 392, y: 198, left: '61.25%', top: '45%' },
  { x: 528, y: 246, left: '82.5%', top: '55.9%' },
  { x: 184, y: 312, left: '28.75%', top: '70.9%' },
  { x: 456, y: 312, left: '71.25%', top: '70.9%' },
];

/* Tiered crescent inside mobile arched chamber viewBox 400x500 */
const MOBILE_SLOTS = [
  { x: 114, y: 162, left: '28.5%', top: '32.4%' },
  { x: 286, y: 162, left: '71.5%', top: '32.4%' },
  { x: 106, y: 368, left: '26.5%', top: '73.6%' },
  { x: 294, y: 368, left: '73.5%', top: '73.6%' },
  { x: 200, y: 248, left: '50%', top: '49.6%' },
  { x: 200, y: 422, left: '50%', top: '84.4%' },
];

const ACCENT_HEX = {
  gold: '#EBCF83',
  lavender: '#B9A3D1',
  blush: '#E6A0B3',
  moonlight: '#EAE5D8',
};

const DUST_PARTICLES = [
  { id: 'd1', cx: 146, cy: 132, r: 1.8, color: '#EBCF83', delay: '0s' },
  { id: 'd2', cx: 320, cy: 112, r: 2.1, color: '#EAE5D8', delay: '1.1s' },
  { id: 'd3', cx: 484, cy: 136, r: 1.7, color: '#B9A3D1', delay: '2.2s' },
  { id: 'd4', cx: 192, cy: 296, r: 1.6, color: '#E6A0B3', delay: '0.6s' },
  { id: 'd5', cx: 324, cy: 266, r: 2.0, color: '#EBCF83', delay: '1.7s' },
  { id: 'd6', cx: 448, cy: 294, r: 1.7, color: '#EAE5D8', delay: '2.8s' },
  { id: 'd7', cx: 268, cy: 156, r: 1.4, color: '#EBCF83', delay: '0.9s' },
  { id: 'd8', cx: 374, cy: 158, r: 1.5, color: '#B9A3D1', delay: '2.0s' },
];

/**
 * Custom botanical SVG relic crest rendered inside glass cloches and lectern plaques.
 */
export function VaultRelicIcon({ relic = 'seed-crystal', accent = 'gold', size = 40 }) {
  const stroke = ACCENT_HEX[accent] || ACCENT_HEX.gold;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="vault-relic-svg"
    >
      {relic === 'seed-crystal' && (
        <>
          <polygon
            points="24,6 35,20 24,41 13,20"
            stroke={stroke}
            strokeWidth="1.65"
            fill="rgba(235, 207, 131, 0.14)"
          />
          <path d="M24 6 L24 41 M13 20 L35 20" stroke={stroke} strokeOpacity="0.55" strokeWidth="1" />
          <path
            d="M11 33 C11 26 16 24 20 24 M37 33 C37 26 32 24 28 24"
            stroke="#EAE5D8"
            strokeOpacity="0.65"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="20" r="2.6" fill={stroke} />
        </>
      )}

      {relic === 'astrolabe-bloom' && (
        <>
          <circle cx="24" cy="24" r="16" stroke={stroke} strokeOpacity="0.7" strokeWidth="1.4" />
          <circle
            cx="24"
            cy="24"
            r="11.5"
            stroke="#EAE5D8"
            strokeOpacity="0.45"
            strokeDasharray="3 3"
            strokeWidth="1"
          />
          <path
            d="M24 11 C27.5 18 30 20.5 37 24 C30 27.5 27.5 30 24 37 C20.5 30 18 27.5 11 24 C18 20.5 20.5 18 24 11 Z"
            stroke={stroke}
            strokeWidth="1.45"
            fill="rgba(185, 163, 209, 0.18)"
          />
          <circle cx="24" cy="24" r="2.8" fill={stroke} />
        </>
      )}

      {relic === 'laurel-seal' && (
        <>
          <circle
            cx="24"
            cy="22"
            r="12.5"
            stroke={stroke}
            strokeWidth="1.6"
            fill="rgba(230, 160, 179, 0.14)"
          />
          <path
            d="M15 32 C10 27 10 17 15 12 M33 32 C38 27 38 17 33 12"
            stroke="#EAE5D8"
            strokeOpacity="0.7"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path d="M19 33 L19 42 L24 38.5 L29 42 L29 33" stroke={stroke} strokeWidth="1.4" />
          <path
            d="M24 16 L25.8 20.2 L30.3 20.7 L26.9 23.8 L27.8 28.2 L24 26 L20.2 28.2 L21.1 23.8 L17.7 20.7 L22.2 20.2 Z"
            fill={stroke}
            fillOpacity="0.85"
          />
        </>
      )}

      {relic === 'starlight-lantern' && (
        <>
          <path d="M24 7 L24 11" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <path
            d="M17 15 L31 15 L34 29 L24 37 L14 29 Z"
            stroke={stroke}
            strokeWidth="1.55"
            fill="rgba(234, 229, 216, 0.1)"
          />
          <path d="M16 15 L24 11 L32 15 M15 29 L33 29" stroke={stroke} strokeOpacity="0.65" strokeWidth="1.2" />
          <path
            d="M24 18 L25.6 22.4 L30 24 L25.6 25.6 L24 30 L22.4 25.6 L18 24 L22.4 22.4 Z"
            fill="#EBCF83"
          />
          <path d="M24 37 L24 41" stroke={stroke} strokeOpacity="0.6" strokeWidth="1.3" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

/**
 * Interactive arched sanctuary housing tiered glass cloche pedestals,
 * golden keystone spotlight cone, and subtle pointer depth parallax.
 */
export function VaultChamber({
  items,
  activeId,
  hoveredId,
  matchingIds = null,
  isDormant = true,
  onSelect,
  onHover,
  reducedMotion = false,
}) {
  const stageRef = useRef(null);
  const depthLayerRef = useRef(null);
  const pedestalRefs = useRef({});
  const [isMobileArch, setIsMobileArch] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobileArch(media.matches);
    sync();

    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  // Fine-pointer micro-parallax across chamber depth
  useEffect(() => {
    const stage = stageRef.current;
    const layer = depthLayerRef.current;
    if (!stage || !layer || reducedMotion) return undefined;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return undefined;

    let rafId = null;
    let targetX = 0;
    let targetY = 0;

    const handleMove = (event) => {
      const rect = stage.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          layer.style.setProperty('--vault-px', `${(targetX * 6).toFixed(2)}px`);
          layer.style.setProperty('--vault-py', `${(targetY * 4).toFixed(2)}px`);
          rafId = null;
        });
      }
    };

    const handleLeave = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      layer.style.setProperty('--vault-px', '0px');
      layer.style.setProperty('--vault-py', '0px');
    };

    stage.addEventListener('pointermove', handleMove);
    stage.addEventListener('pointerleave', handleLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      stage.removeEventListener('pointermove', handleMove);
      stage.removeEventListener('pointerleave', handleLeave);
    };
  }, [reducedMotion]);

  const slotMap = isMobileArch ? MOBILE_SLOTS : DESKTOP_SLOTS;
  const visibleItems = items.slice(0, slotMap.length);
  const focusId = hoveredId || activeId || visibleItems[0]?.id;
  const focusIndex = Math.max(
    0,
    visibleItems.findIndex((item) => item.id === focusId)
  );
  const focusSlot = slotMap[focusIndex] || slotMap[0];

  // Keystone apex & spotlight cone geometry matched to active viewBox
  const viewBoxWidth = isMobileArch ? 400 : 640;
  const viewBoxHeight = isMobileArch ? 500 : 440;
  const keystoneX = isMobileArch ? 200 : 320;
  const keystoneY = isMobileArch ? 48 : 48;
  const coneSpread = isMobileArch ? 72 : 96;
  const coneBottomY = Math.min(viewBoxHeight - 24, focusSlot.y + 44);
  const beamPath = `M ${keystoneX - 10} ${keystoneY + 4} L ${keystoneX + 10} ${keystoneY + 4} L ${
    focusSlot.x + coneSpread
  } ${coneBottomY} L ${focusSlot.x - coneSpread} ${coneBottomY} Z`;

  const handleKeyDown = (event, idx) => {
    let nextIdx = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIdx = (idx + 1) % visibleItems.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIdx = (idx - 1 + visibleItems.length) % visibleItems.length;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = visibleItems.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      const nextItem = visibleItems[nextIdx];
      onSelect(nextItem);
      pedestalRefs.current[nextItem.id]?.focus();
    }
  };

  return (
    <div
      ref={stageRef}
      className={`vault-stage ${reducedMotion ? 'is-reduced-motion' : ''}`}
    >
      <div
        ref={depthLayerRef}
        className="vault-stage__depth-layer"
      >
        <svg
          className="vault-arch-svg"
          viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="vaultApseGlow" cx="50%" cy="38%" r="60%">
              <stop offset="0%" stopColor="#355B45" stopOpacity="0.48" />
              <stop offset="58%" stopColor="#142B25" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#0C1B17" stopOpacity="0.92" />
            </radialGradient>
            <linearGradient id="vaultBeamGrad" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#EBCF83" stopOpacity="0.34" />
              <stop offset="55%" stopColor="#EBCF83" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#EBCF83" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="vaultFloorPool" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EBCF83" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#EBCF83" stopOpacity="0" />
            </radialGradient>
          </defs>

          {!isMobileArch ? (
            <>
              {/* Vault recessed apse backdrop */}
              <path
                d="M 48 424 L 48 190 Q 48 44 320 26 Q 592 44 592 190 L 592 424 Z"
                fill="url(#vaultApseGlow)"
              />

              {/* Outer carved archway stone & inner moss filigree rib */}
              <path
                d="M 40 426 L 40 190 Q 40 34 320 18 Q 600 34 600 190 L 600 426"
                fill="none"
                stroke="#355B45"
                strokeWidth="2.2"
                strokeOpacity="0.72"
              />
              <path
                d="M 56 422 L 56 196 Q 56 56 320 38 Q 584 56 584 196 L 584 422"
                fill="none"
                stroke="#EBCF83"
                strokeWidth="1"
                strokeOpacity="0.32"
              />

              {/* Subtle recessed sanctuary apse rings & floor ellipses */}
              <ellipse
                cx="320"
                cy="252"
                rx="228"
                ry="88"
                fill="none"
                stroke="#EAE5D8"
                strokeOpacity="0.09"
                strokeDasharray="4 7"
              />
              <ellipse
                cx="320"
                cy="346"
                rx="252"
                ry="56"
                fill="none"
                stroke="#355B45"
                strokeOpacity="0.45"
              />

              {/* Botanical side vine engravings */}
              <path
                d="M 56 328 C 72 288 76 236 68 184 M 584 328 C 568 288 564 236 572 184"
                fill="none"
                stroke="#B9A3D1"
                strokeOpacity="0.28"
                strokeWidth="1.15"
              />
            </>
          ) : (
            <>
              <path
                d="M 24 484 L 24 156 Q 24 38 200 24 Q 376 38 376 156 L 376 484 Z"
                fill="url(#vaultApseGlow)"
              />
              <path
                d="M 18 486 L 18 156 Q 18 28 200 16 Q 382 28 382 156 L 382 486"
                fill="none"
                stroke="#355B45"
                strokeWidth="2"
                strokeOpacity="0.78"
              />
              <path
                d="M 30 480 L 30 160 Q 30 48 200 34 Q 370 48 370 160 L 370 480"
                fill="none"
                stroke="#EBCF83"
                strokeWidth="0.95"
                strokeOpacity="0.34"
              />
              <ellipse
                cx="200"
                cy="278"
                rx="144"
                ry="136"
                fill="none"
                stroke="#EAE5D8"
                strokeOpacity="0.09"
                strokeDasharray="4 6"
              />
            </>
          )}

          {/* Golden Keystone Spotlight Cone */}
          <path className="vault-spotlight" d={beamPath} fill="url(#vaultBeamGrad)" />

          {/* Floor light pool beneath focused relic */}
          <ellipse
            className="vault-spotlight-pool"
            cx={focusSlot.x}
            cy={focusSlot.y + 30}
            rx={isMobileArch ? 56 : 72}
            ry={18}
            fill="url(#vaultFloorPool)"
          />

          {/* Arch Keystone Crown Crest */}
          <g className="vault-keystone" transform={`translate(${keystoneX}, ${keystoneY})`}>
            <polygon
              points="0,-16 14,-2 0,12 -14,-2"
              fill="#142B25"
              stroke="#EBCF83"
              strokeWidth="1.4"
            />
            <circle cx="0" cy="-2" r="4.2" fill="#EBCF83" />
          </g>

          {/* Subtle ambient dust particles */}
          {DUST_PARTICLES.map((particle) => {
            const px = isMobileArch ? Math.round((particle.cx / 640) * 400) : particle.cx;
            const py = isMobileArch ? Math.round((particle.cy / 440) * 500) : particle.cy;
            return (
              <circle
                key={particle.id}
                className="vault-dust"
                cx={px}
                cy={py}
                r={particle.r}
                fill={particle.color}
                style={{ animationDelay: particle.delay }}
              />
            );
          })}
        </svg>

        {/* Tiered Glass Cloche Pedestals */}
        <div className="vault-pedestals" role="group" aria-label="Vault relic pedestals">
          {visibleItems.map((item, idx) => {
            const slot = slotMap[idx];
            const isSelected = activeId === item.id;
            const isHovered = hoveredId === item.id;
            const isIlluminated = isSelected || isHovered;
            const isFilteredOut = matchingIds && !matchingIds.has(item.id);
            const accentColor = ACCENT_HEX[item.accent] || ACCENT_HEX.gold;

            return (
              <button
                key={item.id}
                ref={(el) => {
                  if (el) pedestalRefs.current[item.id] = el;
                }}
                type="button"
                className={[
                  'vault-pedestal',
                  isSelected ? 'is-active' : '',
                  isHovered ? 'is-hovered' : '',
                  isIlluminated ? 'is-illuminated' : '',
                  isFilteredOut ? 'is-receded' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={{
                  left: slot.left,
                  top: slot.top,
                  '--relic-accent': accentColor,
                }}
                aria-pressed={isSelected}
                onClick={() => {
                  playBotanicalNote(item.accent || 'gold');
                  onSelect(item);
                }}
                onMouseEnter={() => onHover(item.id)}
                onMouseLeave={() => onHover(null)}
                onFocus={() => onHover(item.id)}
                onBlur={() => onHover(null)}
                onKeyDown={(event) => handleKeyDown(event, idx)}
              >
                <span className="vault-cloche" aria-hidden="true">
                  <span className="vault-cloche__dome">
                    <span className="vault-cloche__sheen" />
                    <span className="vault-cloche__relic">
                      <VaultRelicIcon
                        relic={item.relic}
                        accent={item.accent}
                        size={isMobileArch ? 32 : 38}
                      />
                    </span>
                  </span>
                  <span className="vault-cloche__plinth" />
                </span>

                <span className="vault-plate">
                  <span className="vault-plate__tag">
                    {isDormant
                      ? 'Illustrative Niche'
                      : item.year || item.category || `Relic 0${idx + 1}`}
                  </span>
                  <span className="vault-plate__title">{item.title}</span>
                </span>
              </button>
            );
          })}
        </div>

        <span className="vault-stage__caption" aria-hidden="true">
          {isDormant ? 'BOTANICAL SANCTUARY · ILLUSTRATIVE RELIC NICHES' : 'THE SUNKEN RELIQUARY'}
        </span>
      </div>
    </div>
  );
}
