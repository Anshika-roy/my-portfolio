import { useEffect, useRef } from 'react';
import { playBotanicalNote } from '../../utils/forestAudio';
import './MyceliumNetwork.css';

// Non-grid organic coordinates inside viewBox="0 0 640 420"
const NETWORK_ANCHORS = [
  {
    x: 132,
    y: 114,
    xPct: '20.6%',
    yPct: '27.1%',
    rootPath: 'M320 220 C266 205, 198 166, 132 114',
    bridgePath: 'M132 114 C275 72, 468 128, 640 206',
  },
  {
    x: 164,
    y: 318,
    xPct: '25.6%',
    yPct: '75.7%',
    rootPath: 'M320 220 C272 262, 224 294, 164 318',
    bridgePath: 'M164 318 C310 342, 486 286, 640 218',
  },
  {
    x: 498,
    y: 120,
    xPct: '77.8%',
    yPct: '28.6%',
    rootPath: 'M320 220 C382 192, 444 162, 498 120',
    bridgePath: 'M498 120 C548 148, 592 178, 640 206',
  },
  {
    x: 468,
    y: 314,
    xPct: '73.1%',
    yPct: '74.8%',
    rootPath: 'M320 220 C372 254, 424 286, 468 314',
    bridgePath: 'M468 314 C526 284, 584 248, 640 218',
  },
  {
    x: 316,
    y: 78,
    xPct: '49.4%',
    yPct: '18.6%',
    rootPath: 'M320 220 C306 168, 312 122, 316 78',
    bridgePath: 'M316 78 C432 96, 544 152, 640 206',
  },
  {
    x: 324,
    y: 354,
    xPct: '50.6%',
    yPct: '84.3%',
    rootPath: 'M320 220 C334 274, 328 316, 324 354',
    bridgePath: 'M324 354 C438 332, 548 274, 640 218',
  },
];

// Organic secondary hyphae filaments linking neighboring nodes
const CROSS_LINKS = [
  { from: 0, to: 1, d: 'M132 114 C106 186, 118 258, 164 318' },
  { from: 0, to: 2, d: 'M132 114 C252 68, 386 72, 498 120' },
  { from: 1, to: 3, d: 'M164 318 C272 362, 378 358, 468 314' },
  { from: 2, to: 3, d: 'M498 120 C534 186, 522 256, 468 314' },
];

const SPORE_PARTICLES = [
  { cx: 224, cy: 162, r: 2.2, delay: '0s' },
  { cx: 408, cy: 170, r: 1.8, delay: '-1.5s' },
  { cx: 238, cy: 282, r: 2.0, delay: '-2.8s' },
  { cx: 402, cy: 274, r: 2.3, delay: '-0.9s' },
  { cx: 318, cy: 142, r: 1.7, delay: '-3.6s' },
  { cx: 276, cy: 236, r: 1.9, delay: '-2.1s' },
  { cx: 368, cy: 238, r: 1.6, delay: '-4.2s' },
];

function nodesShareTech(a, b) {
  if (!a || !b || a.id === b.id) return false;
  if (a.relatedIds?.includes(b.id) || b.relatedIds?.includes(a.id)) return true;
  if (a.language && b.language && a.language === b.language) return true;
  if (a.languages && b.languages) {
    return a.languages.some((lang) => b.languages.includes(lang));
  }
  return false;
}

/**
 * Interactive SVG underground mycelium root network.
 * Connects a glowing ecosystem core to organic repository / focus-area nodes,
 * with cross-linked technology hyphae, golden spores, and subtle cursor parallax.
 */
export function MyceliumNetwork({
  nodes,
  activeId,
  hoveredId,
  matchingIds,
  isDormant = true,
  onSelect,
  onHover,
  reducedMotion = false,
}) {
  const stageRef = useRef(null);
  const buttonRefs = useRef([]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    if (reducedMotion) {
      stage.style.setProperty('--myc-px', '0px');
      stage.style.setProperty('--myc-py', '0px');
      return undefined;
    }

    let rafId = null;
    const parallax = { targetX: 0, targetY: 0, x: 0, y: 0 };

    const tick = () => {
      parallax.x += (parallax.targetX - parallax.x) * 0.08;
      parallax.y += (parallax.targetY - parallax.y) * 0.08;

      stage.style.setProperty('--myc-px', `${parallax.x.toFixed(2)}px`);
      stage.style.setProperty('--myc-py', `${parallax.y.toFixed(2)}px`);

      if (
        Math.abs(parallax.targetX - parallax.x) > 0.04 ||
        Math.abs(parallax.targetY - parallax.y) > 0.04
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (event) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      parallax.targetX = nx * 4.5;
      parallax.targetY = ny * 3.5;
      scheduleTick();
    };

    const handlePointerLeave = () => {
      parallax.targetX = 0;
      parallax.targetY = 0;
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
  const highlightedNode =
    nodes.find((n) => n.id === highlightedId) || nodes[0] || null;
  const visibleNodes = nodes.slice(0, NETWORK_ANCHORS.length);
  const getAnchorIndex = (index) =>
    visibleNodes.length === 2 && index === 1 ? 2 : index;
  const nodeByAnchor = new Map(
    visibleNodes.map((node, index) => [getAnchorIndex(index), node])
  );

  const handleNodeKeyDown = (event, index) => {
    if (visibleNodes.length < 2) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      const nextIndex = (index + 1) % visibleNodes.length;
      onSelect(visibleNodes[nextIndex]);
      buttonRefs.current[nextIndex]?.focus();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      const prevIndex = (index - 1 + visibleNodes.length) % visibleNodes.length;
      onSelect(visibleNodes[prevIndex]);
      buttonRefs.current[prevIndex]?.focus();
    }
  };

  return (
    <div
      ref={stageRef}
      className={`glass-panel mycelium-stage ${reducedMotion ? 'is-reduced' : ''}`}
      role="group"
      aria-label="Subterranean mycelium contribution network"
    >
      {/* Atmospheric subterranean glow */}
      <div className="mycelium-cavern-glow" aria-hidden="true" />

      <div className="mycelium-canvas-wrap">
        <svg
          className="mycelium-svg"
          viewBox="0 0 640 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Mossy forest floor ceiling overhang */}
          <path
            d="M0 0 L640 0 L640 24 C560 40, 480 18, 390 32 C300 44, 210 18, 120 30 C60 38, 25 26, 0 22 Z"
            fill="#19392f"
            fillOpacity="0.82"
          />

          {/* Background fine root tendrils (depth layer) */}
          <g className="mycelium-bg-roots" stroke="#2d5544" strokeOpacity="0.38">
            <path d="M320 220 C240 228, 150 212, 48 242" strokeWidth="1.2" />
            <path d="M320 220 C404 226, 502 204, 594 236" strokeWidth="1.2" />
            <path d="M220 420 C248 340, 286 276, 320 220" strokeWidth="1.1" />
            <path d="M428 420 C392 344, 356 276, 320 220" strokeWidth="1.1" />
          </g>

          {/* Secondary hyphae cross-links between related nodes */}
          <g className="mycelium-fg-roots">
            {CROSS_LINKS.map((link) => {
              const nodeA = nodeByAnchor.get(link.from);
              const nodeB = nodeByAnchor.get(link.to);
              if (!nodeA || !nodeB) return null;

              const isRelatedToHighlight =
                highlightedNode &&
                ((nodeA.id === highlightedNode.id &&
                  nodesShareTech(highlightedNode, nodeB)) ||
                  (nodeB.id === highlightedNode.id &&
                    nodesShareTech(highlightedNode, nodeA)));

              return (
                <path
                  key={`${link.from}-${link.to}`}
                  className={`mycelium-path mycelium-hypha ${
                    isRelatedToHighlight ? 'is-related' : ''
                  }`}
                  d={link.d}
                  pathLength="1"
                  stroke={isRelatedToHighlight ? '#B9A3D1' : '#355B45'}
                  strokeWidth={isRelatedToHighlight ? '1.8' : '1.1'}
                  strokeDasharray="4 4"
                />
              );
            })}

            {/* Primary glowing roots radiating from Ecosystem Core to each node */}
            {visibleNodes.map((node, index) => {
              const anchor = NETWORK_ANCHORS[getAnchorIndex(index)];
              const isLit = node.id === highlightedId;
              const isSibling =
                highlightedNode && nodesShareTech(highlightedNode, node);

              return (
                <path
                  key={node.id}
                  className={`mycelium-path mycelium-root ${
                    isLit ? 'is-lit' : isSibling ? 'is-sibling' : ''
                  }`}
                  d={anchor.rootPath}
                  pathLength="1"
                  stroke={
                    isLit ? '#EBCF83' : isSibling ? '#B9A3D1' : '#5f8471'
                  }
                  strokeWidth={isLit ? '2.5' : isSibling ? '1.8' : '1.4'}
                  strokeLinecap="round"
                />
              );
            })}

            {/* Visual root bridge extending from active node toward Inspector Panel */}
            {highlightedNode && (() => {
              const activeIdx = visibleNodes.findIndex(
                (n) => n.id === highlightedNode.id
              );
              const anchor = NETWORK_ANCHORS[getAnchorIndex(activeIdx)];
              if (!anchor) return null;

              return (
                <path
                  className="mycelium-bridge-path"
                  d={anchor.bridgePath}
                  pathLength="1"
                  stroke="#EBCF83"
                  strokeWidth="1.6"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                />
              );
            })()}
          </g>

          {/* Subtle drifting golden spores (purely atmospheric) */}
          <g className="mycelium-spores" fill="#EBCF83">
            {SPORE_PARTICLES.map((spore, idx) => (
              <circle
                key={idx}
                className="mycelium-spore"
                cx={spore.cx}
                cy={spore.cy}
                r={spore.r}
                style={{ animationDelay: spore.delay }}
              />
            ))}
          </g>

          {/* Central Glowing Ecosystem Core */}
          <g className="mycelium-core-svg" transform="translate(320 220)">
            <circle
              r="38"
              fill="rgba(20, 43, 37, 0.9)"
              stroke="rgba(235, 207, 131, 0.45)"
              strokeWidth="1.2"
            />
            <circle
              r="28"
              fill="none"
              stroke="rgba(185, 163, 209, 0.35)"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
            <circle r="11" fill="#EBCF83" fillOpacity="0.22" />
            <circle r="5.5" fill="#EBCF83" />
          </g>
        </svg>

        {/* Core label badge */}
        <div className="mycelium-core-label" aria-hidden="true">
          <span>Ecosystem Core</span>
        </div>

        {/* Interactive Repository / Focus-Area Nodes */}
        {visibleNodes.map((node, index) => {
          const anchor = NETWORK_ANCHORS[getAnchorIndex(index)];
          const isActive = node.id === activeId;
          const isHovered = node.id === hoveredId;
          const isRelated =
            highlightedNode && nodesShareTech(highlightedNode, node);
          const isFilteredMatch = !matchingIds || matchingIds.has(node.id);
          const isDimmed =
            !isFilteredMatch || (!isActive && !isHovered && !isRelated);

          return (
            <button
              key={node.id}
              ref={(el) => {
                buttonRefs.current[index] = el;
              }}
              type="button"
              className={`mycelium-node mycelium-node--${node.accent || 'gold'} ${
                isActive ? 'is-active' : ''
              } ${isHovered ? 'is-hovered' : ''} ${
                isRelated ? 'is-related' : ''
              } ${isDimmed ? 'is-receded' : ''} ${
                !isFilteredMatch ? 'is-filtered-out' : ''
              }`}
              style={{ left: anchor.xPct, top: anchor.yPct }}
              onClick={() => {
                playBotanicalNote(node.accent || 'gold');
                onSelect(node);
              }}
              onMouseEnter={() => onHover(node.id)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(node.id)}
              onBlur={() => onHover(null)}
              onKeyDown={(e) => handleNodeKeyDown(e, index)}
              aria-pressed={isActive}
              aria-label={`${isDormant ? 'Illustrative focus area' : 'Repository'}: ${
                node.label || node.name
              }`}
            >
              <span className="mycelium-node__cap" aria-hidden="true">
                <span className="mycelium-node__ring" />
                <span className="mycelium-node__spore" />
              </span>
              <span className="mycelium-node__text">
                <span className="mycelium-node__tag">
                  {isDormant ? 'Focus' : node.language || node.category}
                </span>
                <span className="mycelium-node__name">
                  {node.label || node.name}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
