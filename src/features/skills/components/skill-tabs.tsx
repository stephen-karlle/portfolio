import { motion } from "motion/react";

import { useTabKeys } from "@/hooks/useTabKeys";
import { cn } from "@/lib/utils";

import { SKILL_FOLDERS } from "../constants/skill-folders";

type SkillTabsProps = {
  selectedIndex: number;
  onSelect: (index: number) => void;
};

export function SkillTabs({ selectedIndex, onSelect }: SkillTabsProps) {
  const { listRef, handleKeyDown } = useTabKeys<HTMLDivElement>(SKILL_FOLDERS.length, selectedIndex, onSelect);

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label="Skill groups"
      onKeyDown={handleKeyDown}
      className="grid w-full grid-cols-3 gap-1 rounded-2xl bg-white/[0.03] p-1 sm:grid-cols-6"
    >
      {SKILL_FOLDERS.map(({ id, title, accent, icon: Icon }, index) => {
        const isSelected = index === selectedIndex;
        return (
          <button
            key={id}
            id={`skill-tab-${id}`}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-controls="skill-files"
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(index)}
            className={cn(
              "relative flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-1.5 text-[11px] font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-200 sm:gap-2 sm:text-xs",
              isSelected ? "text-gray-200" : "text-gray-400 hover:text-gray-200",
            )}
          >
            {isSelected && (
              <motion.span
                layoutId="skill-tab-background"
                className="absolute inset-0 rounded-xl"
                style={{ backgroundColor: `${accent}14`, boxShadow: `inset 0 0 0 1px ${accent}40` }}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative" style={isSelected ? { color: accent } : undefined}>
              <Icon className="h-3.5 w-3.5" />
            </span>
            <span className="relative truncate">{title}</span>
          </button>
        );
      })}
    </div>
  );
}
