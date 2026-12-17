const WALL_HEIGHT = 32
const WALL_LEAN = -0.4666

const walls = [
  { x: -717, y: -202, width: 343.4, slope: 1.7519 },
  { x: -373.6, y: 399.6, width: 1090.6, slope: -0.1812 },
]

const BoardLight = ({ accent }: { accent: string }) => {
  return (
    <div
      aria-hidden
      className="absolute left-1/2 top-1/2 hidden h-0 w-0 lg:block lg:scale-68 xl:scale-86 2xl:scale-95"
      style={{ "--light": accent } as React.CSSProperties}
    >
      <div
        className="skill-ground absolute -left-[1000px] h-[1600px] w-[2000px]"
        style={{
          top: -800,
          translate: `${WALL_HEIGHT * WALL_LEAN}px ${WALL_HEIGHT}px`,
          backgroundImage:
            "radial-gradient(closest-side, color-mix(in srgb, #030712 30%, transparent) 50%, color-mix(in srgb, #030712 62%, transparent) 76%, #030712 97%), linear-gradient(90deg, color-mix(in srgb, var(--light) 60%, #030712) 1.5px, transparent 1.5px), linear-gradient(color-mix(in srgb, var(--light) 60%, #030712) 1.5px, transparent 1.5px)",
          backgroundSize: "100% 100%, 100px 100px, 100px 100px",
          backgroundPosition: "0 0, 50% 50%, 50% 50%",
        }}
      >
        <div
          className="absolute left-[360px] top-[400px] h-[800px] w-[1280px] animate-[fade-in_1s_ease-out] bg-(--light) motion-reduce:animate-none"
          style={{
            boxShadow:
              "0 0 90px 10px color-mix(in srgb, var(--light) 75%, transparent), 0 0 200px 60px color-mix(in srgb, var(--light) 38%, transparent)",
          }}
        />
      </div>

      <svg width="1" height="1" className="absolute left-0 top-0 animate-light-up overflow-visible motion-reduce:animate-none">
        <defs>
          <linearGradient id="board-wall" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.1" style={{ stopColor: "color-mix(in srgb, var(--light) 45%, #ffffff)" }} />
            <stop offset="0.34" style={{ stopColor: "color-mix(in srgb, var(--light) 95%, #ffffff)" }} />
            <stop offset="0.72" style={{ stopColor: "color-mix(in srgb, var(--light) 55%, #060a16)" }} />
            <stop offset="1" style={{ stopColor: "color-mix(in srgb, var(--light) 18%, #050914)" }} />
          </linearGradient>
          <linearGradient id="board-streaks" x1="0" x2="0.09" y1="0" y2="0" spreadMethod="reflect">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.1" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {walls.map(({ x, y, width, slope }) => (
          <g key={x} transform={`matrix(1 ${slope} ${WALL_LEAN} 1 ${x} ${y})`}>
            <rect width={width} height={WALL_HEIGHT} fill="url(#board-wall)" />
            <rect width={width} height={WALL_HEIGHT} fill="url(#board-streaks)" />
            <rect y={WALL_HEIGHT - 2} width={width} height="2.5" fill="#ffffff" opacity="0.9" />
          </g>
        ))}
      </svg>
    </div>
  )
}

export default BoardLight
