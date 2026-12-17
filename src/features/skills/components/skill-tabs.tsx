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
      className="relative z-10 grid grid-cols-3 gap-x-2 sm:flex sm:gap-x-4"
    >
      {SKILL_FOLDERS.map(({ id, title }, index) => {
        const isSelected = index === selectedIndex;
        return (
          <button
            key={id}
            id={`skill-tab-${id}`}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-controls="skill-logos"
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(index)}
            className={cn(
              "relative flex h-11 cursor-pointer items-center justify-center rounded-lg px-1.5 text-xs sm:px-3 font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-200 sm:text-sm",
              isSelected ? "text-gray-200" : "text-gray-400 hover:text-gray-200",
            )}
          >
            {isSelected && (
              <motion.span
                layoutId="skill-tab-background"
                className="absolute inset-x-3 bottom-0 h-px bg-violet-400"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative truncate">{title}</span>
          </button>
        );
      })}
    </div>
  );
}
