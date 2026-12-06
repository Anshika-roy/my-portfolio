import { useEffect, useRef } from 'react';
import { playBotanicalNote } from '../../utils/forestAudio';
import './WoodlandTree.css';

// Coordinates aligned directly to the four SVG branch endpoints inside viewBox 460x500
const BRANCH_ANCHORS = [
  {
    xPct: '22.6%',
    yPct: '63.2%',
    conduitPath: 'M228 380 C186 356, 146 336, 104 316',
  },
  {
    xPct: '77.4%',
    yPct: '53.6%',
    conduitPath: 'M234 342 C278 318, 320 294, 356 268',
  },
  {
    xPct: '26.1%',
    yPct: '36.4%',
    conduitPath: 'M226 268 C186 238, 152 212, 120 182',
  },
  {
    xPct: '72.6%',
    yPct: '25.6%',
    conduitPath: 'M232 222 C268 192, 302 162, 334 128',
  },
];

const LEAF_CLUSTERS = [
  { x: 92, y: 292, rot: -38, scale: 0.92, fill: '#284f3f' },
  { x: 152, y: 318, rot: -18, scale: 0.78, fill: '#355B45' },
  { x: 368, y: 244, rot: 42, scale: 0.95, fill: '#284f3f' },
  { x: 298, y: 280, rot: 22, scale: 0.76, fill: '#477059' },
  { x: 106, y: 156, rot: -34, scale: 0.98, fill: '#355B45' },
  { x: 168, y: 196, rot: -52, scale: 0.82, fill: '#214537' },
  { x: 344, y: 106, rot: 36, scale: 0.94, fill: '#355B45' },
  { x: 282, y: 146, rot: 48, scale: 0.84, fill: '#4f7a62' },
  { x: 230, y: 74, rot: 4, scale: 1.08, fill: '#2a5241' },
  { x: 192, y: 98, rot: -26, scale: 0.88, fill: '#355B45' },
  { x: 268, y: 94, rot: 28, scale: 0.9, fill: '#214537' },
];

function LeafSpray({ x, y, rot, scale, fill }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
      <path
        d="M0 0 C-10 -12, -12 -28, 0 -40 C12 -28, 10 -12, 0 0 Z"
        fill={fill}
        fillOpacity="0.92"
      />
      <path
        d="M2 -4 C14 -12, 26 -10, 34 -2 C24 8, 12 6, 2 -4 Z"
        fill={fill}
        fillOpacity="0.84"
      />
      <path
        d="M-2 -5 C-14 -12, -26 -9, -33 0 C-22 9, -10 6, -2 -5 Z"
        fill={fill}
        fillOpacity="0.86"
      />
    </g>
  );
}

/**
 * Interactive SVG ancient woodland tree with growing light conduits,
 * cursor-responsive foliage sway, and milestone bud buttons along its branches.
 */
export function WoodlandTree({
  nodes,
  activeId,
  hoveredId,
  isDormant = false,
  onSelect,
  onHover,
  reducedMotion = false,
}) {
  const stageRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    if (reducedMotion) {
      stage.style.setProperty('--leaf-sway-x', '0px');
      stage.style.setProperty('--leaf-sway-y', '0px');
      return undefined;
    }

    let rafId = null;
    const sway = { targetX: 0, targetY: 0, x: 0, y: 0 };

    const tick = () => {
      sway.x += (sway.targetX - sway.x) * 0.08;
      sway.y += (sway.targetY - sway.y) * 0.08;

      stage.style.setProperty('--leaf-sway-x', `${sway.x.toFixed(2)}px`);
      stage.style.setProperty('--leaf-sway-y', `${sway.y.toFixed(2)}px`);

      if (
        Math.abs(sway.targetX - sway.x) > 0.05 ||
        Math.abs(sway.targetY - sway.y) > 0.05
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
      sway.targetX = nx * 5;
      sway.targetY = ny * 3.5;
      scheduleTick();
    };

    const handlePointerLeave = () => {
      sway.targetX = 0;
      sway.targetY = 0;
      scheduleTick();
    };

    stage.addEventListener('pointermove', handlePointerMove, { passive: true });
    stage.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      stage.removeEventListener('pointermove', handlePointerMove);
      stage.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [reducedMotion]);

  const highlightedId = hoveredId || activeId;

  return (
    <div
      ref={stageRef}
      className={`woodland-tree ${reducedMotion ? 'is-reduced' : ''}`}
      role="group"
      aria-label="Living Woodland milestone tree"
    >
      <div className="woodland-tree__aura" aria-hidden="true" />

      <svg
        className="woodland-tree__svg"
        viewBox="0 0 460 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Soft mossy woodland floor */}
        <path
          d="M52 478 C95 446, 158 442, 230 452 C302 442, 368 448, 408 478 C362 492, 98 492, 52 478 Z"
          fill="#153128"
          fillOpacity="0.92"
        />
        <path
          d="M96 476 C142 454, 195 456, 230 462 C265 456, 318 454, 364 476 Z"
          fill="#224739"
          fillOpacity="0.88"
        />

        {/* Gnarled trunk & roots */}
        <path
          d="M174 472 C202 454, 212 420, 214 358 C216 286, 218 220, 224 148 C227 116, 228 92, 230 76 C234 96, 236 122, 239 156 C244 224, 244 290, 248 362 C250 420, 260 454, 290 472 C264 468, 244 466, 230 468 C216 466, 198 468, 174 472 Z"
          fill="#10251e"
        />
        <path
          d="M214 466 C220 412, 222 332, 224 252 C226 196, 228 144, 230 88"
          stroke="#274c3e"
          strokeWidth="3"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />

        {/* Branch silhouettes */}
        <path
          d="M222 384 C180 358, 140 338, 102 316 C142 330, 184 344, 224 366 Z"
          fill="#153128"
        />
        <path
          d="M238 346 C282 320, 322 296, 358 268 C318 286, 278 306, 236 330 Z"
          fill="#153128"
        />
        <path
          d="M224 274 C184 242, 150 214, 118 182 C154 202, 188 226, 228 256 Z"
          fill="#17352b"
        />
        <path
          d="M236 226 C272 194, 304 162, 336 128 C302 152, 268 178, 234 210 Z"
          fill="#17352b"
        />

        {/* Delicate crown twigs */}
        <path
          d="M230 140 C210 118, 198 104, 186 92 M232 132 C252 112, 262 102, 274 90"
          stroke="#23483b"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Layered canopy foliage with subtle cursor-reactive sway */}
        <g className="woodland-tree__leaves">
          {LEAF_CLUSTERS.map((spray, idx) => (
            <LeafSpray key={idx} {...spray} />
          ))}
        </g>

        {/* Growing luminous trunk sap line */}
        <path
          className="woodland-tree__vine woodland-tree__trunk-vine"
          d="M230 466 C228 395, 228 320, 230 245 C231 185, 230 130, 230 84"
          pathLength="1"
          stroke="#EBCF83"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Branch light conduits connecting trunk to milestone buds */}
        {BRANCH_ANCHORS.map((anchor, index) => {
          const node = nodes[index];
          const isLit = node && node.id === highlightedId;

          return (
            <path
              key={anchor.conduitPath}
              className={`woodland-tree__vine woodland-tree__branch-vine ${
                isLit ? 'is-lit' : ''
              }`}
              d={anchor.conduitPath}
              pathLength="1"
              stroke={isLit ? '#EBCF83' : '#879F8C'}
              strokeWidth={isLit ? '2.4' : '1.6'}
              strokeLinecap="round"
            />
          );
        })}

        {/* Subtle golden forest pollen flecks */}
        <g className="woodland-tree__sparkles" fill="#EBCF83">
          <circle cx="152" cy="138" r="2" fillOpacity="0.6" />
          <circle cx="305" cy="196" r="1.8" fillOpacity="0.55" />
          <circle cx="176" cy="264" r="1.6" fillOpacity="0.5" />
          <circle cx="272" cy="84" r="2.2" fillOpacity="0.65" />
        </g>
      </svg>

      {/* Interactive HTML Milestone Bud Buttons overlaid accurately on branch tips */}
      {nodes.slice(0, BRANCH_ANCHORS.length).map((node, index) => {
        const anchor = BRANCH_ANCHORS[index];
        const isActive = node.id === activeId;
        const isHovered = node.id === hoveredId;

        return (
          <button
            key={node.id}
            type="button"
            className={`woodland-bud woodland-bud--${node.accent || 'gold'} ${
              isDormant ? 'is-dormant' : ''
            } ${isActive ? 'is-active' : ''} ${isHovered ? 'is-hovered' : ''}`}
            style={{ left: anchor.xPct, top: anchor.yPct }}
            onClick={() => {
              playBotanicalNote(node.accent || 'gold');
              onSelect(node);
            }}
            onMouseEnter={() => onHover(node.id)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(node.id)}
            onBlur={() => onHover(null)}
            aria-pressed={isActive}
            aria-label={`${node.category}: ${node.label || node.role}`}
          >
            <span className="woodland-bud__halo" aria-hidden="true" />
            <span className="woodland-bud__core" aria-hidden="true">
              <span className="woodland-bud__petal woodland-bud__petal--left" />
              <span className="woodland-bud__petal woodland-bud__petal--right" />
              <span className="woodland-bud__jewel" />
            </span>

            <span className="woodland-bud__tooltip" aria-hidden="true">
              <span className="woodland-bud__tooltip-cat">{node.category}</span>
              <span className="woodland-bud__tooltip-title">
                {node.label || node.role}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
