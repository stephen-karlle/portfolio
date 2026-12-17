import type { ReactNode } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";

const TURN_DEGREES = 46;
const PULL_IN_PX = 150;
const DEPTH_PX = 210;
const SHADE = 0.58;
const THICKNESS_STYLES = "absolute inset-y-3 w-3 bg-[linear-gradient(to_top,#10162c,#2b3157)]";

type CarouselSlideProps = {
  order: number;
  position: MotionValue<number>;
  children: ReactNode;
};

export function CarouselSlide({ order, position, children }: CarouselSlideProps) {
  const offset = useTransform(position, (current) => order - current);
  const turn = useTransform(offset, (value) => Math.max(-1, Math.min(1, value)) * -TURN_DEGREES);
  const pullIn = useTransform(offset, (value) => value * -PULL_IN_PX);
  const depth = useTransform(offset, (value) => Math.min(Math.abs(value), 3) * -DEPTH_PX);
  const shade = useTransform(offset, (value) => Math.min(Math.abs(value), 1.4) * SHADE);

  return (
    <motion.li
      className="pointer-events-auto relative w-[17rem] flex-shrink-0 [transform-style:preserve-3d] sm:w-[23rem]"
      style={{ x: pullIn, z: depth, rotateY: turn }}
    >
      {children}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-xl bg-primary"
        style={{ opacity: shade }}
      />
      <span aria-hidden className={`${THICKNESS_STYLES} left-0 origin-left [transform:rotateY(90deg)]`} />
      <span aria-hidden className={`${THICKNESS_STYLES} right-0 origin-right [transform:rotateY(-90deg)]`} />
    </motion.li>
  );
}
