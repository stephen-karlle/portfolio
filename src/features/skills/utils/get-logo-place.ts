import type { LogoPlace } from "../types/skill.types";

const GOLDEN_ANGLE = 2.39996;
const NEAR_DEPTHS = [0.95, 0.35, 0.7, 0.5, 1, 0.2, 0.6, 0.85, 0.4, 0.75, 0.25, 0.9, 0.5];
const FAR_SPREAD = 1.08;
const FAR_OPACITY = 0.1;

const round = (value: number) => Math.round(value * 1000) / 1000;

function getSpiralPoint(index: number, count: number, turn: number) {
  const distance = Math.sqrt((index + 0.6) / count);
  const angle = index * GOLDEN_ANGLE + turn;
  return { x: round(Math.cos(angle) * distance), y: round(Math.sin(angle) * distance) };
}

export function getNearPlace(index: number, count: number): LogoPlace {
  return { ...getSpiralPoint(index, count, 2.6), depth: NEAR_DEPTHS[index % NEAR_DEPTHS.length], opacity: 1 };
}

export function getFarPlace(order: number, count: number): LogoPlace {
  const { x, y } = getSpiralPoint(order, count, 0.4);
  const distance = Math.hypot(x, y);
  return {
    x: round(x * FAR_SPREAD),
    y: round(y * FAR_SPREAD),
    depth: 0,
    opacity: round(FAR_OPACITY * Math.max(0, 1 - distance) ** 0.5),
  };
}
