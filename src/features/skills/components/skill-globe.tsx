import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

import { SKILL_FOLDERS } from "../constants/skill-folders";
import { useGlobeSpin } from "../hooks/ui/useGlobeSpin";
import type { GlobeLogo as GlobeLogoItem } from "../types/skill.types";

import { GlobeLogo } from "./shared/globe-logo";
import { SkillPlanet } from "./shared/skill-planet";

const ALL_LOGOS: GlobeLogoItem[] = SKILL_FOLDERS.flatMap(({ id, skills }, folderIndex) =>
  skills.map((skill, index) => ({ key: `${id}-${skill.name}`, skill, folderIndex, index, count: skills.length })),
);

type SkillGlobeProps = {
  selectedIndex: number;
  isRunning: boolean;
};

export function SkillGlobe({ selectedIndex, isRunning }: SkillGlobeProps) {
  const isStill = usePrefersReducedMotion();
  const { globeRef, canvasRef, listRef, pointerHandlers } = useGlobeSpin({
    logos: ALL_LOGOS,
    selectedIndex,
    isRunning,
    isStill,
  });

  return (
    <div
      ref={globeRef}
      {...pointerHandlers}
      className={cn(
        "relative size-[22.5rem] shrink-0 cursor-grab touch-pan-y select-none rounded-full active:cursor-grabbing sm:-mt-10 sm:size-[44rem]",
        !isRunning && "[&_*]:[animation-play-state:paused]",
      )}
    >
      <SkillPlanet />
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full text-brand-200"
      />
      <ul
        ref={listRef}
        id="skill-logos"
        role="tabpanel"
        aria-labelledby={`skill-tab-${SKILL_FOLDERS[selectedIndex].id}`}
        className="absolute inset-0"
      >
        {ALL_LOGOS.map(({ key, skill, folderIndex, index }) => (
          <GlobeLogo key={key} skill={skill} order={index} isNear={folderIndex === selectedIndex} />
        ))}
      </ul>
    </div>
  );
}
