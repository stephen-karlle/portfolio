"use client";

import { useRef } from "react";
import { useInView } from "motion/react";

import { cn } from "@/lib/utils";

const FLARE_PATH = "M600 18C604 190 700 380 1060 470V560H140V470C500 380 596 190 600 18Z";
const EDGE_PATH = "M600 18C604 190 700 380 1060 470M600 18C596 190 500 380 140 470";

const rays = [
  { left: 386, right: 454, opacity: 0.35 },
  { left: 468, right: 512, opacity: 0.4 },
  { left: 537, right: 573, opacity: 0.5 },
  { left: 620, right: 660, opacity: 0.5 },
  { left: 681, right: 729, opacity: 0.4 },
  { left: 751, right: 819, opacity: 0.35 },
];

const panels = [
  { x: 330, y: 200, width: 90 },
  { x: 430, y: 130, width: 64 },
  { x: 520, y: 60, width: 40 },
  { x: 640, y: 60, width: 40 },
  { x: 706, y: 130, width: 64 },
  { x: 780, y: 200, width: 90 },
];

const sparks = [
  { path: "M600 60C602 230 660 380 750 470", duration: 4.2, delay: 0 },
  { path: "M600 60C598 230 518 380 390 470", duration: 5, delay: -1.3 },
  { path: "M600 60C602 230 704 380 870 470", duration: 5.8, delay: -2.6 },
  { path: "M600 60C598 230 540 380 450 470", duration: 4.6, delay: -3.4 },
];

const steadyStars: [number, number, number][] = [
  [503, 215, 0.9],
  [831, 305, 1.0],
  [156, 70, 1.2],
  [612, 469, 1.8],
  [140, 173, 1.3],
  [757, 201, 1.6],
  [237, 194, 1.0],
  [72, 388, 1.6],
  [576, 159, 1.0],
  [613, 381, 1.7],
  [782, 104, 1.6],
  [711, 403, 1.2],
  [529, 151, 1.0],
  [593, 105, 1.7],
  [1141, 213, 0.8],
  [617, 353, 1.5],
  [658, 451, 1.3],
  [867, 276, 1.4],
  [902, 291, 1.0],
  [644, 192, 1.6],
  [108, 101, 0.8],
  [594, 325, 1.3],
];

const twinklingStars: [number, number, number][] = [
  [985, 418, 1.1],
  [420, 94, 1.2],
  [435, 385, 1.4],
  [585, 154, 1.2],
  [676, 384, 1.4],
  [682, 111, 1.6],
  [488, 202, 1.6],
  [506, 122, 1.1],
  [383, 208, 1.3],
  [107, 242, 1.5],
  [605, 436, 1.5],
  [689, 69, 1.1],
  [678, 138, 1.6],
  [860, 377, 1.5],
  [179, 210, 1.4],
  [929, 209, 0.9],
];

export function LightFlare() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none relative -mx-4 -mb-14 flex h-[15rem] justify-center self-stretch sm:-mb-20 sm:h-[24.5rem]"
    >
      <div className="glow absolute top-[60%] h-[30rem] w-full opacity-25 sm:h-[38rem] sm:w-[78rem] [--glow:var(--color-violet-600)]" />

      <div
        className={cn(
          "absolute left-1/2 top-0 h-[560px] w-[1200px] origin-top -translate-x-1/2 scale-[0.43] sm:scale-70",
          !isInView && "[&_*]:[animation-play-state:paused]",
        )}
      >
        <div className="h-full w-full origin-top animate-flare-swell motion-reduce:animate-none">
          <svg viewBox="0 0 1200 560" className="absolute inset-0 h-full w-full overflow-visible">
            <defs>
              <radialGradient id="flare-body" gradientUnits="userSpaceOnUse" cx="600" cy="300" r="430">
                <stop offset="0" stopColor="#d6bcff" />
                <stop offset="0.28" stopColor="#a273ff" />
                <stop offset="0.52" stopColor="#7c3aed" />
                <stop offset="0.78" stopColor="#4c1d95" stopOpacity="0.75" />
                <stop offset="1" stopColor="#1e0b45" stopOpacity="0" />
              </radialGradient>
              <radialGradient
                id="flare-haze"
                gradientUnits="userSpaceOnUse"
                r="1"
                gradientTransform="translate(600 345) scale(200 120)"
              >
                <stop offset="0" stopColor="#e6e2ff" stopOpacity="0.85" />
                <stop offset="0.5" stopColor="#c3a6ff" stopOpacity="0.42" />
                <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
              </radialGradient>
              <radialGradient
                id="flare-core"
                gradientUnits="userSpaceOnUse"
                r="1"
                gradientTransform="translate(600 280) scale(84 190)"
              >
                <stop offset="0" stopColor="#ffffff" stopOpacity="0.8" />
                <stop offset="0.42" stopColor="#f2f0ff" stopOpacity="0.7" />
                <stop offset="0.72" stopColor="#dccbff" stopOpacity="0.4" />
                <stop offset="1" stopColor="#b48cff" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="flare-ray" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
                <stop offset="1" stopColor="#d9c7ff" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="flare-edge" gradientUnits="userSpaceOnUse" x1="0" y1="18" x2="0" y2="455">
                <stop offset="0" stopColor="#e3d0ff" stopOpacity="0" />
                <stop offset="0.25" stopColor="#eadcff" />
                <stop offset="0.7" stopColor="#b794ff" />
                <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="flare-panel" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#7c3aed" stopOpacity="0" />
                <stop offset="1" stopColor="#7c3aed" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="flare-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="0.14" stopColor="#ffffff" />
                <stop offset="0.58" stopColor="#ffffff" />
                <stop offset="0.78" stopColor="#ffffff" stopOpacity="0.45" />
                <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
              <mask id="flare-mask">
                <rect width="1200" height="560" fill="url(#flare-fade)" />
              </mask>
              <clipPath id="flare-clip">
                <path d={FLARE_PATH} />
              </clipPath>
            </defs>

            <g mask="url(#flare-mask)">
              {panels.map(({ x, y, width }) => (
                <g key={x}>
                  <rect x={x} y={y} width={width} height={470 - y} fill="url(#flare-panel)" />
                  <path d={`M${x} ${y}V470`} stroke="#b794ff" strokeOpacity="0.16" />
                </g>
              ))}
              <g clipPath="url(#flare-clip)">
                <rect width="1200" height="560" fill="#030712" />
                <rect width="1200" height="560" fill="url(#flare-body)" />
                <rect width="1200" height="560" fill="url(#flare-haze)" />
                <rect width="1200" height="560" fill="url(#flare-core)" />
              </g>
            </g>
            <path d={EDGE_PATH} fill="none" stroke="url(#flare-edge)" strokeWidth="1.4" />
            {steadyStars.map(([x, y, radius]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={radius} fill="#e9e0ff" opacity="0.45" />
            ))}
          </svg>

          <div
            className="absolute inset-0 [mask-image:linear-gradient(transparent_14%,black_30%,black_52%,transparent_92%)]"
            style={{ clipPath: `path("${FLARE_PATH}")` }}
          >
            <svg
              viewBox="0 0 1200 560"
              className="h-full w-full origin-[50%_12%] animate-flare-sway overflow-visible motion-reduce:animate-none"
            >
              {rays.map(({ left, right, opacity }) => (
                <path key={left} d={`M600 60L${left} 560H${right}Z`} fill="url(#flare-ray)" opacity={opacity} />
              ))}
            </svg>
          </div>

          <svg
            viewBox="0 0 1200 560"
            className="absolute inset-0 h-full w-full animate-breathe motion-reduce:animate-none"
          >
            {twinklingStars.map(([x, y, radius]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={radius} fill="#ffffff" opacity="0.8" />
            ))}
          </svg>

          <div className="absolute left-[550px] top-[130px] h-[300px] w-[100px] animate-breathe bg-[radial-gradient(closest-side,rgb(255_255_255/0.85),transparent)] motion-reduce:animate-none" />

          {sparks.map(({ path, duration, delay }) => (
            <span
              key={path}
              className="absolute left-0 top-0 h-[3px] w-2 animate-spark rounded-full bg-white motion-reduce:hidden"
              style={{ offsetPath: `path("${path}")`, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
