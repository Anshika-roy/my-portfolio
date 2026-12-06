import './Butterfly.css';

const BUTTERFLY_THEMES = {
  lavender: {
    wing: '#B99BD8',
    highlight: '#E8F1E9',
    glow: 'rgba(185, 155, 216, 0.4)',
  },
  pink: {
    wing: '#F4AFCB',
    highlight: '#FFF3E0',
    glow: 'rgba(244, 175, 203, 0.4)',
  },
  gold: {
    wing: '#FFE6A1',
    highlight: '#E8F1E9',
    glow: 'rgba(255, 230, 161, 0.45)',
  },
};

/**
 * Delicate animated SVG butterfly with independent left/right wing flapping.
 */
export function Butterfly({
  accent = 'lavender',
  size = 42,
  slow = false,
  className = '',
  style,
}) {
  const theme = BUTTERFLY_THEMES[accent] || BUTTERFLY_THEMES.lavender;

  return (
    <span
      className={`butterfly ${slow ? 'butterfly--slow' : ''} ${className}`}
      style={style}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ filter: `drop-shadow(0 0 10px ${theme.glow})` }}
      >
        {/* Left Wings */}
        <g className="butterfly__wing-left">
          <path
            d="M49 48 C34 22, 10 24, 14 45 C17 57, 34 57, 49 52 Z"
            fill={theme.wing}
            fillOpacity="0.82"
          />
          <path
            d="M49 53 C34 57, 20 68, 25 78 C31 87, 45 73, 49 56 Z"
            fill={theme.wing}
            fillOpacity="0.65"
          />
          <circle cx="28" cy="40" r="3" fill={theme.highlight} fillOpacity="0.7" />
        </g>

        {/* Right Wings */}
        <g className="butterfly__wing-right">
          <path
            d="M51 48 C66 22, 90 24, 86 45 C83 57, 66 57, 51 52 Z"
            fill={theme.wing}
            fillOpacity="0.82"
          />
          <path
            d="M51 53 C66 57, 80 68, 75 78 C69 87, 55 73, 51 56 Z"
            fill={theme.wing}
            fillOpacity="0.65"
          />
          <circle cx="72" cy="40" r="3" fill={theme.highlight} fillOpacity="0.7" />
        </g>

        {/* Delicate Body & Antennae */}
        <ellipse cx="50" cy="52" rx="2.2" ry="12" fill="#E8F1E9" fillOpacity="0.9" />
        <path
          d="M49 41 C45 33, 41 31, 38 30 M51 41 C55 33, 59 31, 62 30"
          stroke="#FFE6A1"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
