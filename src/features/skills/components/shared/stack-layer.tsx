import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

import type { SkillFolder } from "../../types/skill.types";

type StackLayerProps = {
  folder: SkillFolder;
  offset: number;
  order: number;
  isSelected: boolean;
  isAbove: boolean;
  litIndex: number;
  onSelect: () => void;
};

export function StackLayer({ folder, offset, order, isSelected, isAbove, litIndex, onSelect }: StackLayerProps) {
  return (
    <div
      className="pointer-events-none absolute left-1/2 top-1/2 h-0 w-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      style={{ transform: `translateY(${offset}px)`, zIndex: -order + 10 }}
    >
      <div
        aria-hidden
        onClick={onSelect}
        className={cn(
          "stack-plate pointer-events-auto absolute -left-[170px] -top-[170px] h-[340px] w-[340px] cursor-pointer rounded-[44px] ring-1 ring-inset transition-[background-color,box-shadow,opacity] duration-500",
          isSelected ? "stack-plate-lit bg-[#1c1542]/95 ring-violet-300/40" : "ring-white/15 hover:ring-violet-400/50",
          !isSelected && (isAbove ? "bg-transparent opacity-45" : "bg-secondary/80"),
        )}
      >
        {isSelected && (
          <ul className="absolute inset-7 grid grid-cols-4 content-center gap-2">
            {folder.skills.map(({ name, icon: Icon }, index) => (
              <li
                key={name}
                className="flex aspect-square animate-[fade-in_0.5s_ease-out_backwards] items-center justify-center motion-reduce:animate-none"
                style={{ animationDelay: `${200 + index * 35}ms` } as CSSProperties}
              >
                <Icon
                  className={cn(
                    "h-9 w-9 transition-colors duration-500",
                    index === litIndex ? "text-white" : "text-violet-300/40",
                  )}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
