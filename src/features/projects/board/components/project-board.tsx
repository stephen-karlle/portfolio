"use client";

import { useCallback, useRef, useState } from "react";
import { useInView } from "motion/react";

import type { Project } from "@/features/projects/shared";
import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

import { ProjectTile } from "./cards/project-tile";
import { BoardHeader } from "./layout/board-header";
import { BoardLight } from "./layout/board-light";
import { BoardRail } from "./layout/board-rail";
import { BoardSidebar } from "./layout/board-sidebar";

const ADVANCE_MS = 2600;
const GLOW_ORDER_GAP = 3;
const SIDE_TILES = 2;
const FEWEST_COLUMNS = 4;

export function ProjectBoard({ projects }: { projects: Project[] }) {
  const boardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(boardRef, { amount: 0.2 });
  const hasEntered = useInView(boardRef, { amount: 0.15, once: true });
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const litIndexes = isPaused ? [activeIndex] : [activeIndex, (activeIndex + GLOW_ORDER_GAP) % projects.length];
  const columnCount = Math.max(projects.length - 1 - SIDE_TILES, FEWEST_COLUMNS);

  const advance = useCallback(() => setActiveIndex((current) => (current + 1) % projects.length), [projects.length]);

  useAutoAdvance({
    isRunning: isInView && !isPaused && !prefersReducedMotion,
    intervalMs: ADVANCE_MS,
    onAdvance: advance,
  });

  const renderTile = (project: Project, index: number, className?: string) => (
    <ProjectTile
      key={project.name}
      project={project}
      order={index}
      hasEntered={hasEntered}
      isInView={isInView}
      isLit={hasEntered && litIndexes.includes(index)}
      isFeatured={index === 0}
      onActivate={() => setActiveIndex(index)}
      className={className}
    />
  );

  return (
    <div className="pointer-events-none relative mt-10 flex w-full max-w-4xl items-center justify-center px-4 sm:px-6 lg:mt-0 lg:h-[36rem] lg:max-w-none lg:px-0 xl:h-[44rem] 2xl:h-[49rem]">
      <BoardLight hasEntered={hasEntered} />
      <div
        ref={boardRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        className={cn(
          "project-board pointer-events-auto relative flex w-full shrink-0 rounded-xl bg-gradient-to-r from-secondary to-primary ring-1 ring-gray-900 lg:h-[50rem] lg:w-[80rem] lg:scale-68 lg:animate-hologram lg:p-2 xl:scale-86 2xl:scale-95 motion-reduce:animate-none",
          !isInView && "[animation-play-state:paused] [&_*]:[animation-play-state:paused]",
        )}
      >
        <BoardRail />
        <BoardSidebar projects={projects} activeIndex={activeIndex} />

        <div className="relative flex min-w-0 flex-1 flex-col">
          <BoardHeader projectCount={projects.length} />
          <ul className="grid grid-cols-2 gap-3 px-4 pb-5 lg:grid-cols-3 lg:gap-4 lg:px-6 lg:pb-4">
            {renderTile(projects[0], 0, "col-span-2 lg:row-span-2")}
            {projects.slice(1, 1 + SIDE_TILES).map((project, index) => renderTile(project, index + 1))}
          </ul>
          <ul
            className="grid grid-cols-2 gap-3 px-4 pb-5 lg:grid-cols-[repeat(var(--columns),minmax(0,1fr))] lg:gap-4 lg:px-6"
            style={{ "--columns": columnCount } as React.CSSProperties}
          >
            {projects.slice(1 + SIDE_TILES).map((project, index) => renderTile(project, index + 1 + SIDE_TILES))}
          </ul>
        </div>
      </div>
    </div>
  );
}
