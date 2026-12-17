import { TileGlow } from "@/components/effects/tile-glow";
import { cn } from "@/lib/utils";

import type { Skill } from "../../types/skill.types";

type SkillFileProps = {
  skill: Skill;
  accent: string;
  order: number;
  hasEntered: boolean;
  isLit: boolean;
};

export function SkillFile({ skill, accent, order, hasEntered, isLit }: SkillFileProps) {
  const Icon = skill.icon;

  return (
    <li
      style={{ "--accent": accent, animationDelay: `${order * 45}ms` } as React.CSSProperties}
      className={cn(
        "group relative h-[5.5rem] hover:z-10 motion-reduce:animate-none sm:h-24",
        hasEntered ? "animate-rise" : "opacity-0 motion-reduce:opacity-100",
      )}
    >
      <div
        className={cn(
          "pointer-events-none relative flex h-full flex-col rounded-xl bg-[#0b0f1a] ring-1 ring-white/[0.07] transition-[translate,background-color] ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:-translate-y-2 group-hover:bg-[#111827] group-hover:duration-300 motion-reduce:transition-none",
          isLit ? "-translate-y-1.5 duration-700" : "translate-y-0 duration-1000",
        )}
      >
        <div className="relative flex flex-1 items-center justify-center text-gray-300 transition-colors duration-300 group-hover:text-(--accent)">
          <Icon className="h-6 w-6" />
        </div>
        <p className="relative truncate border-t border-white/[0.06] px-2.5 py-2 text-center text-[11px] text-gray-200 sm:text-xs">
          {skill.name}
        </p>
        <TileGlow isLit={isLit} isTinted />
      </div>
    </li>
  );
}
