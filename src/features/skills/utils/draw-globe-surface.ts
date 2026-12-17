import { projectPlace } from "./globe";

const MERIDIAN_COUNT = 12;
const MERIDIAN_STEPS = 28;
const STAR_COUNT = 70;
const GOLDEN_ANGLE = 2.39996;

const STARS = Array.from({ length: STAR_COUNT }, (_, index) => ({
  latitude: Math.asin(0.55 - (1.5 * (index + 0.5)) / STAR_COUNT),
  longitude: index * GOLDEN_ANGLE * 1.7,
  size: 0.8 + (index % 4) * 0.25,
}));

const getLight = (y: number) => Math.min(1, Math.max(0, (y + 0.45) / 1.1));

export function drawGlobeSurface(context: CanvasRenderingContext2D, size: number, radius: number, turn: number) {
  const center = size / 2;
  context.clearRect(0, 0, size, size);
  context.lineWidth = 1;

  for (let line = 0; line < MERIDIAN_COUNT; line += 1) {
    const longitude = turn + (line * Math.PI * 2) / MERIDIAN_COUNT;
    let previous = projectPlace({ latitude: -Math.PI / 2, longitude });
    for (let step = 1; step <= MERIDIAN_STEPS; step += 1) {
      const point = projectPlace({ latitude: -Math.PI / 2 + (step * Math.PI) / MERIDIAN_STEPS, longitude });
      if (point.depth > 0 && previous.depth > 0) {
        context.globalAlpha = getLight(point.y) * (0.1 + 0.3 * (1 - point.depth));
        context.beginPath();
        context.moveTo(center + previous.x * radius, center + previous.y * radius);
        context.lineTo(center + point.x * radius, center + point.y * radius);
        context.stroke();
      }
      previous = point;
    }
  }

  STARS.forEach(({ latitude, longitude, size: starSize }) => {
    const { x, y, depth } = projectPlace({ latitude, longitude: longitude + turn });
    if (depth <= 0) return;
    context.globalAlpha = 0.6 * getLight(y) * Math.min(1, depth * 3);
    context.beginPath();
    context.arc(center + x * radius, center + y * radius, starSize, 0, Math.PI * 2);
    context.fill();
  });
}
