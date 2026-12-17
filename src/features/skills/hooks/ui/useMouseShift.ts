import { useCallback, type MouseEvent } from "react";
import { useSpring } from "motion/react";

const SHIFT_SPRING = { stiffness: 50, damping: 16 };

export function useMouseShift() {
  const mouseX = useSpring(0, SHIFT_SPRING);
  const mouseY = useSpring(0, SHIFT_SPRING);

  const handleMouseMove = useCallback(
    ({ clientX, clientY, currentTarget }: MouseEvent) => {
      const { left, top, width, height } = currentTarget.getBoundingClientRect();
      mouseX.set(0.5 - (clientX - left) / width);
      mouseY.set(0.5 - (clientY - top) / height);
    },
    [mouseX, mouseY],
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  return { mouseX, mouseY, handleMouseMove, handleMouseLeave };
}
