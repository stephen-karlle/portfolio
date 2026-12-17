"use client";

import { useRef, useState } from "react";
import { motion, useInView, type PanInfo } from "motion/react";

import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

import { RING_RADIUS, SMALL_RING_RADIUS } from "../constants/ring";
import { TESTIMONIALS } from "../constants/testimonials";
import { useReviewRing } from "../hooks/ui/useReviewRing";

import { ReviewQuote } from "./shared/review-quote";
import { ReviewRing } from "./shared/review-ring";
import { ReviewerPuck } from "./shared/reviewer-puck";

const ADVANCE_MS = 9000;
const SWIPE_PX = 50;

export function ReviewStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stageRef, { amount: 0.4 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const isWide = useMediaQuery("(min-width: 40rem)");
  const radius = isWide ? RING_RADIUS : SMALL_RING_RADIUS;
  const [isPaused, setIsPaused] = useState(false);
  const { activeIndex, position, goNext, goPrevious, goTo } = useReviewRing(TESTIMONIALS.length);

  useAutoAdvance({
    isRunning: isInView && !isPaused && !prefersReducedMotion,
    intervalMs: ADVANCE_MS,
    onAdvance: goNext,
  });

  const handlePanEnd = (_event: PointerEvent, { offset }: PanInfo) => {
    if (offset.x < -SWIPE_PX) goNext();
    if (offset.x > SWIPE_PX) goPrevious();
  };

  return (
    <motion.div
      ref={stageRef}
      onPanEnd={handlePanEnd}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative flex w-full touch-pan-y flex-col items-center"
    >
      <ReviewQuote testimonial={TESTIMONIALS[activeIndex]} />

      <div className="relative mt-20 h-24 w-full sm:mt-28 sm:h-36">
        <ReviewRing radius={radius} />
        <div className="absolute left-1/2 top-0">
          {TESTIMONIALS.map(({ id, name }, index) => (
            <ReviewerPuck
              key={id}
              name={name}
              index={index}
              count={TESTIMONIALS.length}
              radius={radius}
              position={position}
              isActive={index === activeIndex}
              onSelect={() => goTo(index)}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
