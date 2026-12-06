import { useEffect, useRef, useState } from 'react';
import { playBotanicalNote } from '../../utils/forestAudio';
import './GreenhousePortal.css';

const PORTAL_FIREFLIES = [
  { id: 'f1', cx: 148, cy: 138, r: 2.3, color: '#EBCF83', delay: '0s' },
  { id: 'f2', cx: 416, cy: 128, r: 2.0, color: '#B9A3D1', delay: '1.1s' },
  { id: 'f3', cx: 112, cy: 256, r: 1.8, color: '#EAE5D8', delay: '2.0s' },
  { id: 'f4', cx: 444, cy: 252, r: 2.2, color: '#EBCF83', delay: '0.7s' },
  { id: 'f5', cx: 212, cy: 96, r: 1.7, color: '#E6A0B3', delay: '1.6s' },
  { id: 'f6', cx: 356, cy: 94, r: 1.8, color: '#EAE5D8', delay: '2.5s' },
];

/**
 * Illuminated botanical conservatory portal overlooking the Moonlit Lake.
 * Houses a wax-sealed dispatch letter that pulses golden when email is copied.
 */
export function GreenhousePortal({
  isDispatched = false,
  selectedTopic = 'Opportunity',
  onTriggerCopy,
  reducedMotion = false,
}) {
  const stageRef = useRef(null);
  const depthRef = useRef(null);
  const [releasedFlies, setReleasedFlies] = useState([]);
  const flyCounterRef = useRef(0);

  const handleReleaseFirefly = () => {
    if (reducedMotion) return;
    playBotanicalNote('lavender');
    const id = ++flyCounterRef.current;
    const xPct = 28 + Math.round(Math.random() * 44);
    setReleasedFlies((prev) => [...prev.slice(-5), { id, xPct }]);
    window.setTimeout(() => {
      setReleasedFlies((prev) => prev.filter((f) => f.id !== id));
    }, 2600);
  };

  useEffect(() => {
    const stage = stageRef.current;
    const depth = depthRef.current;
    if (!stage || !depth || reducedMotion) return undefined;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return undefined;

    let rafId = null;

    const onMove = (event) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          depth.style.setProperty('--portal-px', `${(nx * 6).toFixed(2)}px`);
          depth.style.setProperty('--portal-py', `${(ny * 4).toFixed(2)}px`);
          rafId = null;
        });
      }
    };

    const onLeave = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      depth.style.setProperty('--portal-px', '0px');
      depth.style.setProperty('--portal-py', '0px');
    };

    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={stageRef}
      className={`portal-stage ${isDispatched ? 'is-dispatched' : ''} ${
        reducedMotion ? 'is-reduced' : ''
      }`}
    >
      <div ref={depthRef} className="portal-depth-layer">
        <svg
          className="portal-svg"
          viewBox="0 0 560 400"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="portalSkyGlow" cx="50%" cy="44%" r="54%">
              <stop offset="0%" stopColor="#EBCF83" stopOpacity="0.22" />
              <stop offset="46%" stopColor="#B9A3D1" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#0C1B17" stopOpacity="0.92" />
            </radialGradient>
            <linearGradient id="portalLake" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#19392F" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#0A1713" stopOpacity="0.96" />
            </linearGradient>
          </defs>

          {/* Conservatory Arched Glass Window Frame */}
          <path
            d="M 52 332 L 52 178 Q 52 38 280 26 Q 508 38 508 178 L 508 332 Z"
            fill="url(#portalSkyGlow)"
            stroke="#355B45"
            strokeWidth="2.2"
          />
          <path
            d="M 68 332 L 68 182 Q 68 54 280 42 Q 492 54 492 182 L 492 332"
            fill="none"
            stroke="#EBCF83"
            strokeOpacity="0.32"
            strokeWidth="1"
          />

          {/* Conservatory Mullions & Botanical Lattice */}
          <line x1="156" y1="74" x2="156" y2="332" stroke="#355B45" strokeOpacity="0.48" />
          <line x1="404" y1="74" x2="404" y2="332" stroke="#355B45" strokeOpacity="0.48" />
          <path
            d="M 68 250 C 98 228 118 190 124 148 M 492 250 C 462 228 442 190 436 148"
            fill="none"
            stroke="#B9A3D1"
            strokeOpacity="0.32"
            strokeWidth="1.25"
          />

          {/* Glowing Central Portal Rings */}
          <circle
            cx="280"
            cy="192"
            r="92"
            fill="rgba(20, 43, 37, 0.45)"
            stroke="#EBCF83"
            strokeOpacity="0.44"
            strokeWidth="1.2"
          />
          <circle
            cx="280"
            cy="192"
            r="74"
            fill="none"
            stroke="#EAE5D8"
            strokeOpacity="0.22"
            strokeDasharray="4 6"
          />

          {/* Moonlit Lake Reflection Band */}
          <rect x="24" y="332" width="512" height="54" rx="12" fill="url(#portalLake)" />
          <ellipse cx="280" cy="348" rx="135" ry="6" fill="#EBCF83" fillOpacity="0.14" />
          <line
            x1="196"
            y1="362"
            x2="364"
            y2="362"
            stroke="#EAE5D8"
            strokeOpacity="0.18"
            strokeLinecap="round"
          />
          <line
            x1="228"
            y1="373"
            x2="332"
            y2="373"
            stroke="#EBCF83"
            strokeOpacity="0.24"
            strokeLinecap="round"
          />

          {/* Ambient Conservatory Fireflies */}
          {PORTAL_FIREFLIES.map((f) => (
            <circle
              key={f.id}
              className="portal-firefly"
              cx={f.cx}
              cy={f.cy}
              r={f.r}
              fill={f.color}
              style={{ animationDelay: f.delay }}
            />
          ))}
        </svg>

        {/* Interactive Wax-Sealed Botanical Envelope Trigger */}
        <button
          type="button"
          className="portal-letter-trigger"
          onClick={() => {
            playBotanicalNote('gold');
            onTriggerCopy?.();
          }}
          aria-label="Copy email address via enchanted dispatch letter"
        >
          <span className="portal-letter-envelope" aria-hidden="true">
            <svg width="78" height="54" viewBox="0 0 78 54" fill="none">
              <rect
                x="2"
                y="2"
                width="74"
                height="50"
                rx="8"
                fill="#142B25"
                stroke="#EBCF83"
                strokeWidth="1.5"
              />
              <path
                d="M4 6 L39 31 L74 6"
                stroke="#EBCF83"
                strokeOpacity="0.72"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <circle cx="39" cy="30" r="8" fill="#E6A0B3" fillOpacity="0.88" stroke="#EAE5D8" />
              <path
                d="M39 25.5 L40.3 28.7 L43.5 30 L40.3 31.3 L39 34.5 L37.7 31.3 L34.5 30 L37.7 28.7 Z"
                fill="#142B25"
              />
            </svg>
          </span>
          <span className="portal-letter-tag">
            {isDispatched ? 'Address Copied ✦' : `${selectedTopic} · Tap Seal to Copy`}
          </span>
        </button>

        {/* Released Moonlit Lake Fireflies */}
        {releasedFlies.map((fly) => (
          <span
            key={fly.id}
            className="portal-released-firefly"
            style={{ left: `${fly.xPct}%` }}
            aria-hidden="true"
          />
        ))}

        {!reducedMotion && (
          <button
            type="button"
            className="portal-lake-trigger"
            onClick={handleReleaseFirefly}
            aria-label="Release a glowing firefly over the moonlit lake"
          >
            Release Firefly ✦
          </button>
        )}

        <span className="portal-stage__caption" aria-hidden="true">
          CONSERVATORY POST · MOONLIT LAKE
        </span>
      </div>
    </div>
  );
}
