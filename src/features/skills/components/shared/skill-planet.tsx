const CENTER = 500;
const RADIUS = 496;
const LATITUDES = [0.3, 0.52, 0.7, 0.84, 0.94];
const STARS = [
  { x: 262, y: 742, radius: 1.6 },
  { x: 338, y: 866, radius: 2.1 },
  { x: 417, y: 792, radius: 1.5 },
  { x: 486, y: 921, radius: 2 },
  { x: 561, y: 838, radius: 1.6 },
  { x: 634, y: 900, radius: 2.1 },
  { x: 706, y: 779, radius: 1.5 },
  { x: 781, y: 812, radius: 1.8 },
  { x: 178, y: 690, radius: 1.5 },
  { x: 846, y: 684, radius: 1.6 },
];

export function SkillPlanet() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 size-[44rem] -translate-x-1/2 -translate-y-1/2 max-sm:size-[34rem]"
    >
      <span className="glow absolute -bottom-20 left-1/2 h-44 w-[46rem] -translate-x-1/2 [--glow:color-mix(in_srgb,var(--color-light-deep)_38%,transparent)]" />
      <svg
        viewBox="0 0 1000 1000"
        className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,transparent_22%,black_72%)]"
      >
        <defs>
          <radialGradient id="planet-body" cx="0.5" cy="0.41" r="0.6">
            <stop offset="0.5" stopColor="#030712" />
            <stop offset="0.7" stopColor="var(--color-brand-950)" />
            <stop offset="0.84" stopColor="var(--color-brand-700)" />
            <stop offset="0.93" stopColor="var(--color-brand-500)" />
            <stop offset="0.975" stopColor="var(--color-brand-200)" />
            <stop offset="1" stopColor="#ffffff" />
          </radialGradient>
          <linearGradient id="planet-line" x1="0" x2="1">
            <stop offset="0" stopColor="var(--color-brand-300)" stopOpacity="0.5" />
            <stop offset="0.5" stopColor="var(--color-brand-300)" stopOpacity="0.05" />
            <stop offset="1" stopColor="var(--color-brand-300)" stopOpacity="0.5" />
          </linearGradient>
          <clipPath id="planet-clip">
            <circle cx={CENTER} cy={CENTER} r={RADIUS} />
          </clipPath>
        </defs>
        <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="#030712" />
        <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="url(#planet-body)" opacity="0.74" />
        <g clipPath="url(#planet-clip)">
          {LATITUDES.map((latitude) => {
            const halfWidth = RADIUS * Math.sqrt(1 - latitude * latitude);
            const height = CENTER + RADIUS * latitude;
            return (
              <path
                key={latitude}
                d={`M${CENTER - halfWidth} ${height}A${halfWidth} ${halfWidth * 0.24} 0 0 0 ${CENTER + halfWidth} ${height}`}
                fill="none"
                stroke="url(#planet-line)"
                strokeWidth="1.4"
              />
            );
          })}
        </g>
        <circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          fill="none"
          stroke="var(--color-brand-100)"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        {STARS.map(({ x, y, radius }) => (
          <circle key={x} cx={x} cy={y} r={radius} fill="var(--color-brand-100)" opacity="0.55" />
        ))}
      </svg>
    </div>
  );
}
