/**
 * Illustrated SVG woodland components for the Midnight Botanical Garden:
 * - DistantTreeline: misty conifer & broadleaf woodland silhouettes across the horizon
 * - ForestEdgeTree: gnarled trunks, root flare, bark grain, inward branches, hanging moss & overlapping leaf clusters
 * - HangingVine: trailing woodland vines with varied pointed leaves
 * - FernFrond: curved botanical fern fronds with leaflets aligned along a quadratic curve
 * - WoodlandMossBank: mossy forest-floor cushions and wild grass blades
 */

const FERN_LEAFLETS = [
  { t: 0.14, len: 22, angle: -44 },
  { t: 0.25, len: 27, angle: -46 },
  { t: 0.36, len: 29, angle: -47 },
  { t: 0.47, len: 27, angle: -45 },
  { t: 0.58, len: 24, angle: -42 },
  { t: 0.69, len: 19, angle: -38 },
  { t: 0.79, len: 14, angle: -32 },
  { t: 0.89, len: 9, angle: -24 },
];

const CANOPY_LEAF_SPRAYS = [
  { x: 48, y: 42, scale: 1.15, rot: -12, fill: '#102721' },
  { x: 108, y: 30, scale: 1.05, rot: 8, fill: '#1a3b31' },
  { x: 175, y: 28, scale: 1.0, rot: 16, fill: '#244b3c' },
  { x: 242, y: 38, scale: 0.9, rot: 24, fill: '#355B45' },
  { x: 296, y: 52, scale: 0.78, rot: 30, fill: '#476e57' },
  { x: 76, y: 84, scale: 1.05, rot: 18, fill: '#1f4236' },
  { x: 148, y: 78, scale: 0.96, rot: 26, fill: '#2c5544' },
  { x: 218, y: 82, scale: 0.85, rot: 12, fill: '#3a654f' },
  { x: 42, y: 128, scale: 1.0, rot: -6, fill: '#15322a' },
  { x: 112, y: 132, scale: 0.9, rot: 20, fill: '#284f3f' },
  { x: 178, y: 126, scale: 0.78, rot: 32, fill: '#446b56' },
  { x: 72, y: 186, scale: 0.85, rot: 14, fill: '#1d4035' },
  { x: 136, y: 196, scale: 0.72, rot: 26, fill: '#355B45' },
];

function LeafSpray({ x, y, scale, rot, fill }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
      <path
        d="M0 0 C-14 -12, -16 -32, 0 -46 C16 -32, 14 -12, 0 0 Z"
        fill={fill}
        fillOpacity="0.92"
      />
      <path
        d="M2 -4 C18 -14, 34 -12, 44 -2 C30 10, 14 8, 2 -4 Z"
        fill={fill}
        fillOpacity="0.86"
      />
      <path
        d="M-2 -6 C-18 -14, -34 -10, -42 2 C-28 12, -12 8, -2 -6 Z"
        fill={fill}
        fillOpacity="0.88"
      />
      <path
        d="M0 2 C12 -2, 24 8, 28 22 C14 22, 4 14, 0 2 Z"
        fill={fill}
        fillOpacity="0.8"
      />
    </g>
  );
}

function PineSilhouette({ x, baseY, height, width, fill }) {
  const topY = baseY - height;
  const hw = width / 2;

  return (
    <path
      d={`
        M${x} ${topY}
        C${x + hw * 0.25} ${topY + height * 0.18}, ${x + hw * 0.45} ${topY + height * 0.26}, ${x + hw * 0.42} ${topY + height * 0.28}
        L${x + hw * 0.22} ${topY + height * 0.26}
        C${x + hw * 0.45} ${topY + height * 0.44}, ${x + hw * 0.72} ${topY + height * 0.52}, ${x + hw * 0.74} ${topY + height * 0.56}
        L${x + hw * 0.44} ${topY + height * 0.54}
        C${x + hw * 0.72} ${topY + height * 0.74}, ${x + hw} ${topY + height * 0.84}, ${x + hw} ${topY + height * 0.88}
        L${x + hw * 0.16} ${topY + height * 0.86}
        L${x + hw * 0.14} ${baseY}
        L${x - hw * 0.14} ${baseY}
        L${x - hw * 0.16} ${topY + height * 0.86}
        L${x - hw} ${topY + height * 0.88}
        C${x - hw} ${topY + height * 0.84}, ${x - hw * 0.72} ${topY + height * 0.74}, ${x - hw * 0.44} ${topY + height * 0.54}
        L${x - hw * 0.74} ${topY + height * 0.56}
        C${x - hw * 0.72} ${topY + height * 0.52}, ${x - hw * 0.45} ${topY + height * 0.44}, ${x - hw * 0.22} ${topY + height * 0.26}
        L${x - hw * 0.42} ${topY + height * 0.28}
        C${x - hw * 0.45} ${topY + height * 0.26}, ${x - hw * 0.25} ${topY + height * 0.18}, ${x} ${topY}
        Z
      `}
      fill={fill}
    />
  );
}

export function DistantTreeline({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 540"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="farWoodlandGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#264741" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#142b25" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="midWoodlandGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b3b32" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#11241f" stopOpacity="0.98" />
        </linearGradient>
      </defs>

      {/* Far misty woodland ridge */}
      <path
        d="M0 540 L0 330 C90 285, 160 250, 250 285 C340 230, 420 235, 510 295 C595 270, 665 300, 740 335 C820 295, 900 265, 985 295 C1075 235, 1165 230, 1255 282 C1335 250, 1390 278, 1440 305 L1440 540 Z"
        fill="url(#farWoodlandGrad)"
      />

      {/* Distant conifer silhouettes */}
      <g opacity="0.52">
        <PineSilhouette x={155} baseY={520} height={350} width={110} fill="#1f423a" />
        <PineSilhouette x={285} baseY={520} height={295} width={92} fill="#254c43" />
        <PineSilhouette x={410} baseY={520} height={330} width={104} fill="#1b3a33" />
        <PineSilhouette x={1025} baseY={520} height={325} width={102} fill="#1b3a33" />
        <PineSilhouette x={1155} baseY={520} height={365} width={116} fill="#22473f" />
        <PineSilhouette x={1285} baseY={520} height={305} width={96} fill="#1e4038" />
      </g>

      {/* Tapered organic distant trunks */}
      <g fill="#16332c" fillOpacity="0.72">
        <path d="M196 540 C200 410, 202 280, 198 155 L208 155 C208 280, 211 410, 218 540 Z" />
        <path d="M335 540 C338 430, 342 300, 336 188 L345 188 C347 300, 349 430, 355 540 Z" />
        <path d="M1078 540 C1082 425, 1084 295, 1079 180 L1088 180 C1090 295, 1093 425, 1098 540 Z" />
        <path d="M1222 540 C1225 405, 1228 270, 1222 148 L1232 148 C1234 270, 1236 405, 1242 540 Z" />
      </g>

      {/* Mid-distance dark evergreen woodland floor */}
      <path
        d="M0 540 L0 390 C95 352, 175 348, 265 380 C345 342, 445 358, 535 405 C645 430, 795 430, 905 402 C995 355, 1095 342, 1185 382 C1275 348, 1365 358, 1440 388 L1440 540 Z"
        fill="url(#midWoodlandGrad)"
      />
    </svg>
  );
}

export function ForestEdgeTree({ side = 'left', className = '' }) {
  const isRight = side === 'right';

  return (
    <svg
      className={className}
      viewBox="0 0 380 760"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g transform={isRight ? 'translate(380 0) scale(-1 1)' : undefined}>
        {/* Secondary background trunk */}
        <path
          d="M84 760 C96 595, 98 435, 86 270 C78 175, 92 92, 120 0 L138 0 C112 92, 100 176, 106 272 C116 436, 116 595, 108 760 Z"
          fill="#17342c"
          fillOpacity="0.9"
        />

        {/* Primary gnarled woodland trunk with root flare */}
        <path
          d="M-12 760 L82 760 C56 710, 44 640, 46 540 C48 415, 42 295, 48 180 C54 102, 72 42, 98 -8 L-12 -8 Z"
          fill="#0c1d18"
        />
        <path
          d="M16 760 C34 660, 38 545, 34 420 C30 295, 34 180, 56 80 C66 42, 78 14, 92 -8 L74 -8 C52 40, 36 105, 30 185 C22 300, 24 420, 22 545 C20 645, 10 715, -4 760 Z"
          fill="#15322a"
        />

        {/* Subtle bark texture highlights */}
        <path
          d="M26 680 C34 590, 36 490, 32 390 M38 330 C40 245, 46 165, 62 95"
          stroke="#254c3e"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />

        {/* Organic inward-reaching branches & twigs */}
        <path
          d="M44 185 C106 142, 186 116, 298 100 C244 122, 162 152, 52 206 Z"
          fill="#122b24"
        />
        <path
          d="M58 92 C136 58, 226 42, 346 46 C268 62, 174 82, 66 114 Z"
          fill="#17352c"
        />
        <path
          d="M90 250 C142 226, 198 214, 248 220 C196 232, 148 248, 98 270 Z"
          fill="#1b3d33"
        />
        <path
          d="M164 124 C205 142, 238 158, 266 184 C232 164, 198 148, 152 134 Z"
          fill="#18372e"
        />

        {/* Hanging moss wisps from branches */}
        <path
          d="M190 112 C188 134, 194 148, 191 168 M224 108 C222 126, 226 140, 224 155 M266 104 C264 118, 268 130, 265 144"
          stroke="#4c7560"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />

        {/* Dense overlapping botanical leaf sprays (no ellipse blobs) */}
        {CANOPY_LEAF_SPRAYS.map((spray, idx) => (
          <LeafSpray key={idx} {...spray} />
        ))}
      </g>
    </svg>
  );
}

export function HangingVine({ length = 200, className = '', style }) {
  const leafCount = Math.max(5, Math.floor(length / 30));

  return (
    <svg
      className={className}
      width="64"
      height={length}
      viewBox={`0 0 64 ${length}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      aria-hidden="true"
    >
      <path
        d={`M32 0 Q22 ${length * 0.32} 34 ${length * 0.65} T28 ${length}`}
        stroke="#2c5746"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {Array.from({ length: leafCount }, (_, i) => {
        const y = 16 + i * 26;
        const dir = i % 2 === 0 ? -1 : 1;
        const size = i % 3 === 0 ? 1.15 : 0.88;
        const fill =
          i % 3 === 0 ? '#4d7761' : i % 2 === 0 ? '#355B45' : '#26493b';

        return (
          <path
            key={i}
            d={`M31 ${y} C${31 + dir * 13 * size} ${y + 2}, ${31 + dir * 17 * size} ${y + 13 * size}, ${31 + dir * 5 * size} ${y + 21 * size} C${31 + dir * 2} ${y + 13}, ${31 + dir * 2} ${y + 6}, 31 ${y} Z`}
            fill={fill}
            fillOpacity="0.9"
          />
        );
      })}
    </svg>
  );
}

export function FernFrond({
  size = 155,
  shade = 'evergreen',
  flip = false,
  className = '',
  style,
}) {
  const palette =
    shade === 'sage'
      ? { stem: '#4a7661', leaf: '#5c8a72' }
      : shade === 'deep'
        ? { stem: '#1b3d32', leaf: '#244d3e' }
        : { stem: '#2b5544', leaf: '#355B45' };

  // Quadratic curve anchor points for the arched fern stem
  const p0 = { x: 26, y: 158 };
  const p1 = { x: 46, y: 74 };
  const p2 = { x: 118, y: 16 };

  return (
    <svg
      className={className}
      width={size}
      height={Math.round(size * 1.12)}
      viewBox="0 0 140 162"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      aria-hidden="true"
    >
      <g transform={flip ? 'translate(140 0) scale(-1 1)' : undefined}>
        <path
          d={`M${p0.x} ${p0.y} Q${p1.x} ${p1.y} ${p2.x} ${p2.y}`}
          stroke={palette.stem}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {FERN_LEAFLETS.map((item, idx) => {
          const u = 1 - item.t;
          const x = u * u * p0.x + 2 * u * item.t * p1.x + item.t * item.t * p2.x;
          const y = u * u * p0.y + 2 * u * item.t * p1.y + item.t * item.t * p2.y;

          return (
            <g key={idx} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
              <path
                d={`M0 0 C-9 -6, -${item.len} -9, -${item.len + 4} -2 C-${item.len * 0.68} 4, -9 3, 0 0 Z`}
                fill={palette.leaf}
                fillOpacity="0.92"
                transform={`rotate(${item.angle})`}
              />
              <path
                d={`M0 0 C8 -7, ${item.len} -5, ${item.len + 3} 2 C${item.len * 0.68} 5, 8 4, 0 0 Z`}
                fill={palette.leaf}
                fillOpacity="0.85"
                transform={`rotate(${-item.angle * 0.45})`}
              />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export function WoodlandMossBank({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 210"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Back mossy bank */}
      <path
        d="M0 210 L0 120 C120 78, 240 88, 360 124 C470 156, 600 174, 725 162 C855 150, 975 112, 1095 104 C1225 94, 1340 76, 1440 108 L1440 210 Z"
        fill="#19382f"
      />

      {/* Organic grass blades & woodland tufts along left and right banks */}
      <g fill="#264e3f">
        <path d="M36 142 C24 98, 12 64, 4 38 C20 62, 34 94, 44 140 Z" />
        <path d="M68 136 C64 94, 68 58, 76 30 C78 60, 78 96, 78 138 Z" />
        <path d="M124 134 C132 96, 146 66, 162 46 C152 72, 142 102, 136 138 Z" />
        <path d="M210 148 C206 112, 212 82, 224 60 C222 86, 220 116, 222 150 Z" />
        <path d="M1222 146 C1218 110, 1226 80, 1240 58 C1234 86, 1232 114, 1234 148 Z" />
        <path d="M1310 132 C1302 96, 1290 68, 1274 44 C1292 64, 1306 94, 1318 134 Z" />
        <path d="M1374 136 C1378 96, 1376 60, 1366 32 C1382 56, 1388 94, 1386 138 Z" />
        <path d="M1406 142 C1418 100, 1430 66, 1438 40 C1424 64, 1412 96, 1398 142 Z" />
      </g>

      {/* Velvety foreground moss cushions */}
      <path
        d="M0 210 L0 148 C95 124, 185 130, 275 152 C375 176, 520 186, 720 180 C920 174, 1075 168, 1185 144 C1280 124, 1365 122, 1440 144 L1440 210 Z"
        fill="#142b25"
      />
      <path
        d="M0 210 L0 174 C115 154, 240 166, 370 184 C510 202, 930 202, 1080 182 C1210 164, 1335 156, 1440 174 L1440 210 Z"
        fill="#112520"
      />
    </svg>
  );
}
