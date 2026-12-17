"use client";

import { useCallback, useRef, useState } from "react";
import { useInView } from "motion/react";

import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

import { SKILL_FOLDERS } from "../constants/skill-folders";

import { SkillGlobe } from "./skill-globe";
import { SkillTabs } from "./skill-tabs";

const ADVANCE_MS = 24000;

export function SkillSpace() {
  const spaceRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(spaceRef);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasChosen, setHasChosen] = useState(false);

  const advance = useCallback(() => setSelectedIndex((current) => (current + 1) % SKILL_FOLDERS.length), []);

  useAutoAdvance({
    isRunning: isInView && !isPaused && !hasChosen && !prefersReducedMotion,
    intervalMs: ADVANCE_MS,
    onAdvance: advance,
  });

  const selectFolder = (index: number) => {
    setHasChosen(true);
    setSelectedIndex(index);
  };

  return (
    <div
      ref={spaceRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative flex w-full flex-col items-center gap-6 pb-10 sm:gap-4 sm:pb-6"
    >
      <SkillTabs selectedIndex={selectedIndex} onSelect={selectFolder} />
      <SkillGlobe selectedIndex={selectedIndex} isRunning={isInView} />
    </div>
  );
}
