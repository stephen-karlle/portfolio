import { useEffect } from "react";

type AutoAdvanceOptions = {
  isRunning: boolean;
  intervalMs: number;
  onAdvance: () => void;
};

export const useAutoAdvance = ({ isRunning, intervalMs, onAdvance }: AutoAdvanceOptions) => {
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(onAdvance, intervalMs);
    return () => clearInterval(interval);
  }, [isRunning, intervalMs, onAdvance]);
};
