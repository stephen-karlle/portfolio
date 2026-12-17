import { motion } from "motion/react";

const LIGHT_COLOR = "var(--color-light)";
const WALL_HEIGHT = 18;
const WALL_LEAN = -0.4666;
const HIDDEN_HEIGHT = 20;

const walls = [
  { x: -717, y: -202, width: 343.4, slope: 1.7519 },
  { x: -373.6, y: 399.6, width: 1090.6, slope: -0.1812 },
];

type BoardLightProps = {
  hasEntered: boolean;
};

export function BoardLight({ hasEntered }: BoardLightProps) {
  return (
    <div aria-hidden className="absolute left-1/2 top-1/2 hidden h-0 w-0 lg:block lg:scale-68 xl:scale-86 2xl:scale-95">
      <motion.div
        className="absolute inset-0"
        style={{ "--light": LIGHT_COLOR } as React.CSSProperties}
        initial={{ opacity: 0 }}
        animate={hasEntered ? { opacity: 1 } : undefined}
        transition={{ duration: 0.9, ease: "easeInOut" }}
      >
        <div
          className="project-ground absolute -left-[1000px] h-[1600px] w-[2000px]"
          style={{
            top: -800,
            translate: `${WALL_HEIGHT * WALL_LEAN}px ${WALL_HEIGHT}px`,
            backgroundImage:
              "radial-gradient(closest-side, color-mix(in srgb, #030712 30%, transparent) 50%, color-mix(in srgb, #030712 62%, transparent) 76%, #030712 97%), linear-gradient(90deg, color-mix(in srgb, var(--light) 26%, #030712) 1.5px, transparent 1.5px), linear-gradient(color-mix(in srgb, var(--light) 26%, #030712) 1.5px, transparent 1.5px)",
            backgroundSize: "100% 100%, 100px 100px, 100px 100px",
            backgroundPosition: "0 0, 50% 50%, 50% 50%",
          }}
        >
          <div
            className="absolute left-[360px] top-[400px] h-[800px] w-[1280px] bg-[color-mix(in_srgb,var(--light)_60%,#030712)]"
            style={{
              boxShadow:
                "0 0 26px 2px rgb(223 233 255 / 0.2), 0 0 90px 10px color-mix(in srgb, var(--light) 32%, transparent), 0 0 200px 60px color-mix(in srgb, var(--light) 13%, transparent)",
            }}
          />
        </div>

        <svg width="1" height="1" className="absolute left-0 top-0 overflow-visible">
          <defs>
            <linearGradient id="board-wall" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="var(--color-brand-300)" />
              <stop offset="0.28" stopColor="var(--color-brand-500)" />
              <stop offset="0.52" stopColor="var(--color-brand-700)" />
              <stop offset="0.78" stopColor="var(--color-brand-900)" />
              <stop offset="1" stopColor="var(--color-brand-950)" />
            </linearGradient>
            <linearGradient id="board-core" x1="0" x2="1">
              <stop offset="0" stopColor="var(--color-brand-400)" stopOpacity="0" />
              <stop offset="0.28" stopColor="var(--color-brand-200)" stopOpacity="0.26" />
              <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.72" />
              <stop offset="0.72" stopColor="var(--color-brand-200)" stopOpacity="0.26" />
              <stop offset="1" stopColor="var(--color-brand-400)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="board-streaks" x1="0" x2="0.09" y1="0" y2="0" spreadMethod="reflect">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.1" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          {walls.map(({ x, y, width, slope }) => (
            <g key={x} transform={`matrix(1 ${slope} ${WALL_LEAN} 1 ${x} ${y})`}>
              <rect y={-HIDDEN_HEIGHT} width={width} height={WALL_HEIGHT + HIDDEN_HEIGHT} fill="url(#board-wall)" />
              <rect y={-HIDDEN_HEIGHT} width={width} height={WALL_HEIGHT + HIDDEN_HEIGHT} fill="url(#board-streaks)" />
              <rect y={WALL_HEIGHT - 5} width={width} height="5.5" fill="url(#board-core)" />
            </g>
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
