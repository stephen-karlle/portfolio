"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useInView, type MotionStyle } from "motion/react";

import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

import { SKILL_FOLDERS } from "../constants/skill-folders";
import { useMouseShift } from "../hooks/ui/useMouseShift";
import { getFarPlace, getNearPlace } from "../utils/get-logo-place";

import { FloatingLogo } from "./shared/floating-logo";
import { SkillPlanet } from "./shared/skill-planet";
import { SkillTabs } from "./skill-tabs";

const ADVANCE_MS = 7000;

const ALL_LOGOS = SKILL_FOLDERS.flatMap(({ id, skills }, folderIndex) =>
  skills.map((skill, index) => ({ key: `${id}-${skill.name}`, skill, folderIndex, index, count: skills.length })),
);

export function SkillSpace() {
  const spaceRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(spaceRef, { amount: 0.3 });
  const hasEntered = useInView(spaceRef, { amount: 0.25, once: true });
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasChosen, setHasChosen] = useState(false);
  const { mouseX, mouseY, handleMouseMove, handleMouseLeave } = useMouseShift();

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
      className="relative flex w-full flex-col items-center"
    >
      <SkillTabs selectedIndex={selectedIndex} onSelect={selectFolder} />

      <div
        onMouseMove={prefersReducedMotion ? undefined : handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cn(
          "relative h-[36rem] w-full [--spread-x:9rem] [--spread-y:13.5rem] sm:-mt-20 sm:h-[46rem] sm:[--spread-x:18rem] sm:[--spread-y:16.5rem]",
          !isInView && "[&_*]:[animation-play-state:paused]",
        )}
      >
        <SkillPlanet />
        <motion.ul
          id="skill-logos"
          role="tabpanel"
          aria-labelledby={`skill-tab-${SKILL_FOLDERS[selectedIndex].id}`}
          className="absolute inset-0"
          style={{ "--mouse-x": mouseX, "--mouse-y": mouseY } as MotionStyle}
        >
          {ALL_LOGOS.map(({ key, skill, folderIndex, index, count }, order) => {
            const isNear = hasEntered && folderIndex === selectedIndex;
            return (
              <FloatingLogo
                key={key}
                skill={skill}
                place={isNear ? getNearPlace(index, count) : getFarPlace(order, ALL_LOGOS.length)}
                order={index}
                isNear={isNear}
              />
            );
          })}
        </motion.ul>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-primary to-transparent max-sm:hidden"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-1/5 bg-gradient-to-l from-primary to-transparent max-sm:hidden"
        />
      </div>
    </div>
  );
}
