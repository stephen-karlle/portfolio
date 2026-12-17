import { useCallback, useState } from "react";

import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function useStep(count: number, intervalMs: number, isActive: boolean) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const advance = useCallback(() => setStep((current) => (current + 1) % count), [count]);

  useAutoAdvance({ isRunning: isActive && !prefersReducedMotion, intervalMs, onAdvance: advance });

  return prefersReducedMotion ? count - 1 : step;
}
