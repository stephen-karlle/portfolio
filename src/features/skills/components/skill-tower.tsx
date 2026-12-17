"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useInView } from "motion/react";

import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useStep } from "@/hooks/useStep";
import { cn } from "@/lib/utils";

import { SKILL_FOLDERS } from "../constants/skill-folders";
import { getLayerOffset } from "../utils/get-layer-offset";

import { LayerDetails } from "./shared/layer-details";
import { StackLabels } from "./shared/stack-labels";
import { StackLayer } from "./shared/stack-layer";

const LAYER_MS = 8000;
const TOOL_MS = 1200;
const LAYER_COUNT = SKILL_FOLDERS.length;

export function SkillTower() {
  const towerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(towerRef, { amount: 0.3 });
  const hasEntered = useInView(towerRef, { amount: 0.25, once: true });
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hoveredTool, setHoveredTool] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [hasChosen, setHasChosen] = useState(false);
  const folder = SKILL_FOLDERS[selectedIndex];
  const toolStep = useStep(folder.skills.length, TOOL_MS, isInView && hoveredTool === null);
  const litIndex = hoveredTool ?? toolStep % folder.skills.length;
  const offsets = SKILL_FOLDERS.map((_, index) => (hasEntered ? getLayerOffset(index, selectedIndex, LAYER_COUNT) : 0));

  const advance = useCallback(() => setSelectedIndex((current) => (current + 1) % LAYER_COUNT), []);

  useAutoAdvance({
    isRunning: isInView && !isPaused && !hasChosen && !prefersReducedMotion,
    intervalMs: LAYER_MS,
    onAdvance: advance,
  });

  const selectLayer = (index: number) => {
    setHasChosen(true);
    setHoveredTool(null);
    setSelectedIndex(index);
  };

  return (
    <motion.div
      ref={towerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="flex w-full max-w-6xl flex-col items-center gap-6 lg:flex-row lg:gap-12"
      initial={{ opacity: 0 }}
      animate={hasEntered ? { opacity: 1 } : undefined}
      transition={{ duration: prefersReducedMotion ? 0 : 0.9 }}
    >
      <div className="relative flex w-full flex-col items-center lg:h-[36rem] lg:w-[42rem] lg:flex-shrink-0">
        <StackLabels selectedIndex={selectedIndex} offsets={offsets} onSelect={selectLayer} />

        <div className="relative h-[24rem] w-full lg:absolute lg:inset-y-0 lg:left-24 lg:h-auto lg:w-[38rem]">
          <div
            className={cn(
              "absolute inset-0 isolate animate-hologram max-lg:scale-60 motion-reduce:animate-none",
              !isInView && "[animation-play-state:paused]",
            )}
          >
            {SKILL_FOLDERS.map((layer, index) => (
              <StackLayer
                key={layer.id}
                folder={layer}
                offset={offsets[index]}
                order={index}
                isSelected={index === selectedIndex}
                isAbove={index < selectedIndex}
                litIndex={litIndex}
                onSelect={() => selectLayer(index)}
              />
            ))}
          </div>
        </div>
      </div>

      <LayerDetails folder={folder} litIndex={litIndex} onHover={setHoveredTool} />
    </motion.div>
  );
}
