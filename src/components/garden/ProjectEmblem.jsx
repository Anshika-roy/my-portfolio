import './ProjectEmblem.css';

const ACCENT_TOKENS = {
  gold: {
    primary: '#ebcf83',
    secondary: '#f7e5b2',
    leaf: '#4d8a6b',
    glow: 'rgba(235, 207, 131, 0.45)',
  },
  lavender: {
    primary: '#b9a3d1',
    secondary: '#dfd2ee',
    leaf: '#527d70',
    glow: 'rgba(185, 163, 209, 0.45)',
  },
  moonlight: {
    primary: '#eae5d8',
    secondary: '#ebcf83',
    leaf: '#4f856b',
    glow: 'rgba(234, 229, 216, 0.42)',
  },
  blush: {
    primary: '#e6a0b3',
    secondary: '#f6cad7',
    leaf: '#4d876d',
    glow: 'rgba(230, 160, 179, 0.45)',
  },
};

/**
 * Domain-tailored animated Midnight Botanical SVG emblem replacing the generic flower
 * on project deck cards, archive cards, and the inspection modal.
 */
export function ProjectEmblem({
  projectId,
  variant = 'gold',
  size = 56,
  active = false,
}) {
  const palette = ACCENT_TOKENS[variant] || ACCENT_TOKENS.gold;
  const width = Math.round(size * 2.1);
  const height = size;

  return (
    <svg
      className={`project-emblem ${active ? 'project-emblem--active' : ''}`}
      width={width}
      height={height}
      viewBox="0 0 140 66"
      fill="none"
      style={{ '--emblem-glow': palette.glow }}
      aria-hidden="true"
    >
      {/* Subtle botanical framing tendrils left & right */}
      <path
        d="M28 45 C18 40, 16 26, 26 20 C24 30, 26 38, 34 44"
        stroke={palette.leaf}
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M112 45 C122 40, 124 26, 114 20 C116 30, 114 38, 106 44"
        stroke={palette.leaf}
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity="0.72"
      />

      {projectId === 'greenpulse' && (
        <g className="project-emblem__glyph">
          {/* Botanical leaf + hardware telemetry pulse */}
          <path
            d="M42 46 C42 22, 60 12, 86 14 C86 36, 70 50, 42 46 Z"
            fill={palette.leaf}
            fillOpacity="0.22"
            stroke={palette.primary}
            strokeWidth="1.5"
          />
          <polyline
            className="project-emblem__pulse-line"
            points="32,35 50,35 56,22 64,44 71,27 77,35 106,35"
            stroke={palette.secondary}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="92" cy="18" r="2.6" fill={palette.primary} />
          <circle cx="32" cy="35" r="2.2" fill={palette.primary} opacity="0.8" />
        </g>
      )}

      {projectId === 'aegisvault' && (
        <g className="project-emblem__glyph">
          {/* Protective E2EE cipher ring + keyhole shield */}
          <circle
            className="project-emblem__orbit"
            cx="70"
            cy="33"
            r="24"
            stroke={palette.primary}
            strokeWidth="1.15"
            strokeDasharray="3 4"
            opacity="0.78"
          />
          <path
            d="M70 13 L87 20 V33 C87 43 79.5 50.5 70 54 C60.5 50.5 53 43 53 33 V20 Z"
            fill={palette.leaf}
            fillOpacity="0.24"
            stroke={palette.primary}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="70" cy="30" r="3.4" fill={palette.secondary} />
          <path
            d="M68.5 32.5 L67.8 41 H72.2 L71.5 32.5 Z"
            fill={palette.secondary}
          />
        </g>
      )}

      {projectId === 'financeflow' && (
        <g className="project-emblem__glyph">
          {/* Calendar/Ledger frame + moonlit cashflow sparkline */}
          <rect
            x="45"
            y="14"
            width="50"
            height="38"
            rx="8"
            fill={palette.leaf}
            fillOpacity="0.2"
            stroke={palette.primary}
            strokeWidth="1.5"
          />
          <line x1="45" y1="24" x2="95" y2="24" stroke={palette.primary} strokeOpacity="0.5" strokeWidth="1.2" />
          <path
            d="M52 42 L61 36 L68 39 L78 29 L88 32"
            stroke={palette.secondary}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="78" cy="29" r="2.7" fill={palette.secondary} />
          <path
            d="M84 18 A3.5 3.5 0 1 0 88 21.5 A2.8 2.8 0 1 1 84 18 Z"
            fill={palette.primary}
          />
        </g>
      )}

      {projectId === 'agrimind' && (
        <g className="project-emblem__glyph">
          {/* Sprouting seedling + wireless sensor ripples */}
          <path
            className="project-emblem__ripple project-emblem__ripple--1"
            d="M46 27 C52 17, 60 12, 70 12 C80 12, 88 17, 94 27"
            stroke={palette.primary}
            strokeWidth="1.25"
            strokeLinecap="round"
            opacity="0.55"
          />
          <path
            className="project-emblem__ripple project-emblem__ripple--2"
            d="M53 31 C57.5 23.5, 63 20, 70 20 C77 20, 82.5 23.5, 87 31"
            stroke={palette.secondary}
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.82"
          />
          <line x1="70" y1="53" x2="70" y2="31" stroke={palette.leaf} strokeWidth="2" strokeLinecap="round" />
          <path
            d="M70 39 C58 39, 53 31, 54 24 C63 24, 69 30, 70 39 Z"
            fill={palette.leaf}
            fillOpacity="0.48"
            stroke={palette.primary}
            strokeWidth="1.35"
          />
          <path
            d="M70 34 C81 34, 86 27, 85 21 C76 21, 71 26, 70 34 Z"
            fill={palette.primary}
            fillOpacity="0.32"
            stroke={palette.secondary}
            strokeWidth="1.35"
          />
          <circle cx="70" cy="27" r="2.2" fill={palette.secondary} />
        </g>
      )}

      {projectId === 'vaaniguard' && (
        <g className="project-emblem__glyph">
          {/* Voice-cloning acoustic spectrogram bars inside protective diamond halo */}
          <path
            d="M70 11 L96 33 L70 55 L44 33 Z"
            fill={palette.leaf}
            fillOpacity="0.16"
            stroke={palette.primary}
            strokeWidth="1.3"
            strokeOpacity="0.72"
          />
          {[
            { x: 52, h: 10, d: '0s' },
            { x: 58, h: 18, d: '0.12s' },
            { x: 64, h: 26, d: '0.24s' },
            { x: 70, h: 32, d: '0.08s' },
            { x: 76, h: 24, d: '0.2s' },
            { x: 82, h: 16, d: '0.3s' },
            { x: 88, h: 9, d: '0.16s' },
          ].map((bar) => (
            <rect
              key={bar.x}
              className="project-emblem__bar"
              x={bar.x - 1.5}
              y={33 - bar.h / 2}
              width="3"
              height={bar.h}
              rx="1.5"
              fill={bar.x === 70 ? palette.secondary : palette.primary}
              style={{ animationDelay: bar.d }}
            />
          ))}
        </g>
      )}

      {!['greenpulse', 'aegisvault', 'financeflow', 'agrimind', 'vaaniguard'].includes(projectId) && (
        <g className="project-emblem__glyph">
          <polygon
            points="70,12 85,33 70,54 55,33"
            fill={palette.leaf}
            fillOpacity="0.3"
            stroke={palette.primary}
            strokeWidth="1.5"
          />
          <circle cx="70" cy="33" r="4" fill={palette.secondary} />
        </g>
      )}
    </svg>
  );
}
