import { GLOBE_TILT } from "../../utils/globe";

const CENTER = 500;
const RADIUS = 496;
const LATITUDES = [0.35, 0.05, -0.25, -0.52, -0.76];

export function SkillPlanet() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <span className="glow absolute -bottom-[11%] left-1/2 h-1/4 w-[105%] -translate-x-1/2 [--glow:color-mix(in_srgb,var(--color-light-deep)_38%,transparent)]" />
      <svg
        viewBox="0 0 1000 1000"
        className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,transparent_8%,black_66%)]"
      >
        <defs>
          <radialGradient id="planet-body" cx="0.5" cy="0.41" r="0.6">
            <stop offset="0.5" stopColor="#030712" />
            <stop offset="0.66" stopColor="var(--color-brand-950)" />
            <stop offset="0.77" stopColor="var(--color-brand-900)" />
            <stop offset="0.87" stopColor="var(--color-brand-700)" />
            <stop offset="0.94" stopColor="var(--color-brand-500)" />
            <stop offset="1" stopColor="var(--color-brand-300)" />
          </radialGradient>
          <radialGradient
            id="planet-core"
            gradientUnits="userSpaceOnUse"
            r="1"
            gradientTransform={`translate(${CENTER} ${CENTER + RADIUS}) scale(330 72)`}
          >
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.72" />
            <stop offset="0.42" stopColor="var(--color-brand-50)" stopOpacity="0.5" />
            <stop offset="0.72" stopColor="var(--color-brand-200)" stopOpacity="0.26" />
            <stop offset="1" stopColor="var(--color-brand-400)" stopOpacity="0" />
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
        <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="url(#planet-body)" />
        <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="url(#planet-core)" />
        <g clipPath="url(#planet-clip)">
          {LATITUDES.map((sine) => {
            const halfWidth = RADIUS * Math.sqrt(1 - sine * sine);
            const height = CENTER - RADIUS * sine * Math.cos(GLOBE_TILT);
            return (
              <path
                key={sine}
                d={`M${(CENTER - halfWidth).toFixed(1)} ${height.toFixed(1)}a${halfWidth.toFixed(1)} ${(halfWidth * Math.sin(GLOBE_TILT)).toFixed(1)} 0 0 0 ${(halfWidth * 2).toFixed(1)} 0`}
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
          stroke="var(--color-brand-300)"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
