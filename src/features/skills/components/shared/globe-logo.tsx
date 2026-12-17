import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

import type { Skill } from "../../types/skill.types";

type GlobeLogoProps = {
  skill: Skill;
  order: number;
  isNear: boolean;
};

export function GlobeLogo({ skill: { name, icon: Icon, color = "#ffffff" }, order, isNear }: GlobeLogoProps) {
  return (
    <li
      aria-hidden={!isNear}
      className={cn(
        "invisible absolute left-1/2 top-1/2 h-0 w-0 will-change-transform",
        !isNear && "pointer-events-none",
      )}
    >
      <div className="group absolute -top-4 flex w-28 -translate-x-1/2 flex-col items-center gap-2 sm:-top-7 sm:w-36 sm:gap-3">
        <span className="relative block size-8 sm:size-14">
          {isNear && (
            <span
              aria-hidden
              className="absolute inset-0 animate-breathe text-light blur-[9px] motion-reduce:animate-none [&>svg]:h-full [&>svg]:w-full"
              style={{ animationDelay: `${order * -0.9}s` }}
            >
              <Icon />
            </span>
          )}
          <span
            className="relative block h-full w-full text-white transition-[scale,color] duration-300 group-hover:scale-115 group-hover:text-(--brand) [&>svg]:h-full [&>svg]:w-full"
            style={{ "--brand": color } as CSSProperties}
          >
            <Icon />
          </span>
        </span>
        <span
          className={cn(
            "whitespace-nowrap text-xs text-gray-300 transition-[color,opacity] duration-500 group-hover:text-white sm:text-sm",
            !isNear && "opacity-0",
          )}
        >
          {name}
        </span>
      </div>
    </li>
  );
}
