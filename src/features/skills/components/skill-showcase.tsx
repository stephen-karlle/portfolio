"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useInView } from "motion/react";

import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

import { SKILL_FOLDERS } from "../constants/skill-folders";

import { SkillFiles } from "./skill-files";
import { SkillTabs } from "./skill-tabs";

const ADVANCE_MS = 7000;

export function SkillShowcase() {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(showcaseRef, { amount: 0.3 });
  const hasEntered = useInView(showcaseRef, { amount: 0.25, once: true });
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasChosen, setHasChosen] = useState(false);
  const folder = SKILL_FOLDERS[selectedIndex];
  const FolderIcon = folder.icon;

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
    <div ref={showcaseRef} className="w-full">
      <motion.div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        className="flex w-full flex-col gap-4"
        initial={{ opacity: 0, y: 40 }}
        animate={hasEntered ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <SkillTabs selectedIndex={selectedIndex} onSelect={selectFolder} />

        <div className="w-full rounded-[1.75rem] border border-white/[0.12] bg-white/[0.06] p-1.5 sm:rounded-[2rem] sm:p-2.5">
          <div className="relative w-full overflow-hidden rounded-[1.375rem] border border-white/[0.12] bg-[#070912]/80 p-4 sm:rounded-3xl sm:p-8">
            <span className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:24px_24px]" />
            <span
              key={`glow-${folder.id}`}
              className="glow pointer-events-none absolute -right-60 -top-72 h-[44rem] w-[44rem] animate-[fade-in_0.8s_ease-out] opacity-20"
              style={{ "--glow": folder.accent } as React.CSSProperties}
            />

            <div
              key={folder.id}
              className="relative flex animate-rise items-start justify-between gap-4 motion-reduce:animate-none"
            >
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{folder.title}</h3>
                <p className="mt-2 min-h-[4.5rem] max-w-lg text-sm leading-6 text-gray-400 sm:min-h-12">
                  {folder.description}
                </p>
              </div>
              <span
                className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${folder.accent}1a`, color: folder.accent }}
              >
                <FolderIcon className="h-5 w-5" />
              </span>
            </div>

            <div className="relative mt-6 min-h-[30.75rem] sm:min-h-[19.5rem]">
              <SkillFiles key={folder.id} folder={folder} hasEntered={hasEntered} isActive={isInView} />
            </div>

            <div className="relative mt-6 flex items-center justify-between">
              <p className="text-xs text-gray-400">{folder.skills.length} tools</p>
              <span aria-hidden className="flex gap-1.5">
                {SKILL_FOLDERS.map(({ id, accent }, index) => (
                  <span
                    key={id}
                    className="h-1.5 rounded-full transition-all duration-300"
                    style={{
                      width: index === selectedIndex ? 20 : 6,
                      backgroundColor: index === selectedIndex ? accent : "rgb(255 255 255 / 0.1)",
                    }}
                  />
                ))}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
