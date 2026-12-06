import './BotanicalFlower.css';

const FLOWER_PALETTES = {
  blush: {
    petal: '#E6A0B3',
    petalSoft: '#F3C7D3',
    petalShade: '#B87287',
    center: '#EBCF83',
    glow: 'rgba(230, 160, 179, 0.28)',
  },
  lavender: {
    petal: '#B9A3D1',
    petalSoft: '#D7CAE8',
    petalShade: '#8872A3',
    center: '#EBCF83',
    glow: 'rgba(185, 163, 209, 0.28)',
  },
  moonlight: {
    petal: '#EAE5D8',
    petalSoft: '#F7F4EC',
    petalShade: '#879F8C',
    center: '#EBCF83',
    glow: 'rgba(234, 229, 216, 0.26)',
  },
  gold: {
    petal: '#EBCF83',
    petalSoft: '#F6E5B3',
    petalShade: '#BD9D52',
    center: '#E6A0B3',
    glow: 'rgba(235, 207, 131, 0.3)',
  },
};

const WOODLAND_ANGLES = [0, 72, 144, 216, 288];
const COSMOS_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const STAMEN_ANGLES = [0, 60, 120, 180, 240, 300];

function FlowerStem({ variant = 'woodland' }) {
  return (
    <g>
      <path
        d={
          variant === 'bellflower'
            ? 'M62 168 C57 122, 46 78, 56 40 C61 25, 76 19, 89 27'
            : 'M60 64 C55 98, 66 132, 60 168'
        }
        stroke="#355B45"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Basal woodland leaves */}
      <path
        d="M59 144 C41 134, 27 118, 22 98 C39 103, 52 118, 59 136 Z"
        fill="#274b3b"
      />
      <path
        d="M61 124 C78 112, 92 98, 97 80 C80 85, 68 100, 61 116 Z"
        fill="#355B45"
      />
      <path
        d="M59 156 C46 150, 36 141, 32 130 C44 132, 53 141, 59 150 Z"
        fill="#1e3d30"
      />
    </g>
  );
}

/**
 * Illustrated botanical wildflower with organic veined petals, stamen filaments,
 * curved woodland stem, and gentle hover-bloom interaction.
 */
export function BotanicalFlower({
  variant = 'blush',
  species = 'woodland',
  size = 76,
  interactive = false,
  bloomed = false,
  className = '',
  style,
}) {
  const palette = FLOWER_PALETTES[variant] || FLOWER_PALETTES.blush;
  const height = Math.round(size * 1.42);

  return (
    <span
      className={`botanical-flower ${
        interactive ? 'botanical-flower--interactive' : ''
      } ${bloomed ? 'botanical-flower--bloomed' : ''} ${className}`}
      style={style}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={height}
        viewBox="0 0 120 170"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ filter: `drop-shadow(0 4px 12px ${palette.glow})` }}
      >
        <FlowerStem variant={species} />

        {species === 'bellflower' ? (
          <g className="botanical-flower__bells">
            <g transform="translate(86 30) rotate(18)">
              <path
                d="M0 0 C-10 7, -15 21, -13 31 C-7 25, -2 28, 0 32 C2 28, 7 25, 13 31 C15 21, 10 7, 0 0 Z"
                fill={palette.petal}
                fillOpacity="0.92"
              />
              <path
                d="M0 4 C-4 11, -6 20, -5 27 C-2 24, 2 24, 5 27 C6 20, 4 11, 0 4 Z"
                fill={palette.petalSoft}
                fillOpacity="0.55"
              />
              <path d="M0 24 L0 33" stroke={palette.center} strokeWidth="1.4" />
              <circle cx="0" cy="34" r="2" fill={palette.center} />
            </g>
            <g transform="translate(57 50) rotate(-20) scale(0.82)">
              <path
                d="M0 0 C-10 7, -15 21, -13 31 C-7 25, -2 28, 0 32 C2 28, 7 25, 13 31 C15 21, 10 7, 0 0 Z"
                fill={palette.petalShade}
                fillOpacity="0.9"
              />
              <circle cx="0" cy="32" r="2" fill={palette.center} />
            </g>
          </g>
        ) : (
          <g transform="translate(60 58)">
            <g className="botanical-flower__head">
            {(species === 'cosmos' ? COSMOS_ANGLES : WOODLAND_ANGLES).map(
              (angle) => (
                <g key={angle} transform={`rotate(${angle})`}>
                  <path
                    d={
                      species === 'cosmos'
                        ? 'M0 -5 C-7 -17, -10 -30, -3 -36 C0 -34, 0 -34, 3 -36 C10 -30, 7 -17, 0 -5 Z'
                        : 'M0 -4 C-11 -14, -15 -29, -4 -35 C-1 -33, 1 -33, 4 -35 C15 -29, 11 -14, 0 -4 Z'
                    }
                    fill={palette.petal}
                    fillOpacity="0.9"
                  />
                  <path
                    d="M0 -7 L0 -26"
                    stroke={palette.petalShade}
                    strokeWidth="1"
                    strokeOpacity="0.45"
                    strokeLinecap="round"
                  />
                  <path
                    d="M0 -8 C-4 -16, -5 -24, 0 -29 C5 -24, 4 -16, 0 -8 Z"
                    fill={palette.petalSoft}
                    fillOpacity="0.45"
                  />
                </g>
              )
            )}

            {/* Delicate inner petal cup & stamen crown */}
            <g className="botanical-flower__inner-petals">
              {WOODLAND_ANGLES.map((angle) => (
                <g key={angle} transform={`rotate(${angle + 36})`}>
                  <path
                    d="M0 -3 C-4 -9, -5 -16, 0 -19 C5 -16, 4 -9, 0 -3 Z"
                    fill={palette.petalShade}
                    fillOpacity="0.52"
                  />
                </g>
              ))}
              {STAMEN_ANGLES.map((angle) => (
                <g key={angle} transform={`rotate(${angle})`}>
                  <line
                    x1="0"
                    y1="-4"
                    x2="0"
                    y2="-11"
                    stroke={palette.center}
                    strokeWidth="1"
                    strokeOpacity="0.8"
                  />
                  <circle cx="0" cy="-11.5" r="1.4" fill="#FFF7DF" />
                </g>
              ))}
            </g>

            <circle cx="0" cy="0" r="6" fill={palette.center} />
            <circle cx="0" cy="0" r="2.8" fill="#FFF8E2" fillOpacity="0.92" />
            </g>
          </g>
        )}
      </svg>
    </span>
  );
}
