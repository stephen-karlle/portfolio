import { useCallback, useEffect, useState } from "react";
import { animate, useMotionValue } from "motion/react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const SPIN_SPRING = { type: "spring", stiffness: 55, damping: 15 } as const;

export function useReviewRing(count: number) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [turn, setTurn] = useState(0);
  const position = useMotionValue(0);
  const activeIndex = ((turn % count) + count) % count;

  useEffect(() => {
    if (prefersReducedMotion) {
      position.set(turn);
      return;
    }
    const controls = animate(position, turn, SPIN_SPRING);
    return () => controls.stop();
  }, [position, prefersReducedMotion, turn]);

  const goNext = useCallback(() => setTurn((current) => current + 1), []);
  const goPrevious = useCallback(() => setTurn((current) => current - 1), []);

  const goTo = useCallback(
    (index: number) =>
      setTurn((current) => {
        const forward = (((index - current) % count) + count) % count;
        return current + (forward > count / 2 ? forward - count : forward);
      }),
    [count],
  );

  return { activeIndex, position, goNext, goPrevious, goTo };
}
