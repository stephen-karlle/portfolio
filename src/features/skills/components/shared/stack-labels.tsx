import type { CSSProperties } from "react";

import { useTabKeys } from "@/hooks/useTabKeys";
import { cn } from "@/lib/utils";

import { SKILL_FOLDERS } from "../../constants/skill-folders";

type StackLabelsProps = {
  selectedIndex: number;
  offsets: number[];
  onSelect: (index: number) => void;
};

export function StackLabels({ selectedIndex, offsets, onSelect }: StackLabelsProps) {
  const { listRef, handleKeyDown } = useTabKeys<HTMLDivElement>(SKILL_FOLDERS.length, selectedIndex, onSelect);

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label="Layers of the stack"
      onKeyDown={handleKeyDown}
      className="z-20 grid w-full grid-cols-3 gap-1 lg:pointer-events-none lg:absolute lg:inset-0 lg:block"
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
            aria-controls="skill-layer"
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(index)}
            style={{ "--offset": `${offsets[index]}px` } as CSSProperties}
            className={cn(
              "flex h-11 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg text-xs font-medium outline-none transition-[color,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-violet-400 motion-reduce:transition-none lg:pointer-events-auto lg:absolute lg:left-0 lg:top-1/2 lg:-mt-[22px] lg:w-[6.75rem] lg:translate-y-(--offset) lg:justify-end lg:text-sm",
              isSelected ? "text-violet-300" : "text-gray-400 hover:text-gray-200",
            )}
          >
            {title}
          </button>
        );
      })}
    </div>
  );
}
