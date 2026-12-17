import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

import type { LogoPlace, Skill } from "../../types/skill.types";

const SMALLEST_LOGO = 26;
const DEPTH_GROWTH = 34;
const SMALLEST_SHIFT = 10;
const DEPTH_SHIFT = 110;

type FloatingLogoProps = {
  skill: Skill;
  place: LogoPlace;
  order: number;
  isNear: boolean;
};

export function FloatingLogo({
  skill: { name, icon: Icon, color = "#ffffff" },
  place,
  order,
  isNear,
}: FloatingLogoProps) {
  const { x, y, depth } = place;
  const shift = SMALLEST_SHIFT + depth * DEPTH_SHIFT;
  const size = SMALLEST_LOGO + depth * DEPTH_GROWTH;

  return (
    <li
      aria-hidden={!isNear}
      className={cn(
        "absolute left-1/2 top-1/2 h-0 w-0 transition-[transform,opacity] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        isNear ? "opacity-100" : "pointer-events-none opacity-[0.07]",
      )}
      style={{
        transform: `translate(calc(${x} * var(--spread-x)), calc(${y} * var(--spread-y))) scale(${isNear ? 1 : 0.7})`,
        transitionDelay: isNear ? `${order * 35}ms` : "0ms",
        zIndex: Math.round(depth * 10),
      }}
    >
      <div style={{ transform: `translate(calc(var(--mouse-x) * ${shift}px), calc(var(--mouse-y) * ${shift}px))` }}>
        <div className="group absolute flex w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 max-sm:gap-2 sm:w-36">
          <span
            className={cn("relative block max-sm:scale-80", isNear && "animate-drift motion-reduce:animate-none")}
            style={{ animationDelay: `${order * -1.3}s`, animationDuration: `${6 + (order % 4)}s` }}
          >
            {isNear && (
              <span
                aria-hidden
                className="absolute inset-0 animate-breathe text-light blur-[9px] motion-reduce:animate-none [&>svg]:h-full [&>svg]:w-full"
                style={{ animationDelay: `${order * -0.9}s` }}
              >
                <Icon />
              </span>
            )}
            <span className="relative block transition-[scale] duration-300 group-hover:scale-125">
              <span
                className="block text-white transition-[width,height,color] duration-1000 group-hover:text-(--brand) group-hover:duration-300 [&>svg]:h-full [&>svg]:w-full"
                style={{ width: size, height: size, "--brand": color } as CSSProperties}
              >
                <Icon />
              </span>
            </span>
          </span>
          <span
            className={cn(
              "whitespace-nowrap text-xs text-gray-400 transition-[color,opacity] duration-500 group-hover:text-white sm:text-sm",
              !isNear && "opacity-0",
            )}
          >
            {name}
          </span>
        </div>
      </div>
    </li>
  );
}
