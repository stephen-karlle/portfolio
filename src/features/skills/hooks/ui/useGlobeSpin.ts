import { useEffect, useRef, type PointerEvent } from "react";

import type { GlobeLogo } from "../../types/skill.types";
import { drawGlobeSurface } from "../../utils/draw-globe-surface";
import { getFarPlace, getNearPlace, getStillPlace, getSurfaceMatrix, mixPlaces, projectPlace } from "../../utils/globe";

const TURN_SECONDS = 28;
const SPIN_SPEED = (Math.PI * 2) / TURN_SECONDS;
const HOVER_SPEED = SPIN_SPEED * 0.25;
const GROUP_PUSH = 2.4;
const FASTEST_SPIN = 5;
const SPEED_EASE = 2;
const GROUP_EASE = 4.5;
const FAR_OPACITY = 0.12;
const FAR_SCALE = 0.55;
const HIDDEN_DEPTH = 0.28;
const FADE_DEPTH = 0.3;
const RADIUS_SHARE = 0.496;
const LONGEST_FRAME = 0.05;
const SHARPEST_PIXELS = 1.5;

type UseGlobeSpinOptions = {
  logos: GlobeLogo[];
  selectedIndex: number;
  isRunning: boolean;
  isStill: boolean;
};

export function useGlobeSpin({ logos, selectedIndex, isRunning, isStill }: UseGlobeSpinOptions) {
  const globeRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const motionRef = useRef({ turn: 0, speed: 0, isHovered: false, isDragging: false, pointerX: 0, pointerTime: 0 });
  const nearnessRef = useRef<number[]>([]);
  const shownIndexRef = useRef(selectedIndex);

  useEffect(() => {
    const globe = globeRef.current;
    const canvas = canvasRef.current;
    const list = listRef.current;
    const context = canvas?.getContext("2d");
    if (!isRunning || !globe || !canvas || !list || !context) return;

    const spin = motionRef.current;
    if (shownIndexRef.current !== selectedIndex) {
      shownIndexRef.current = selectedIndex;
      if (!isStill) spin.speed = Math.min(FASTEST_SPIN, spin.speed + GROUP_PUSH);
    }

    const items = Array.from(list.children).filter((item) => item instanceof HTMLElement);
    const places = logos.map(({ index, count }, order) => ({
      near: isStill ? getStillPlace(index, count) : getNearPlace(index, count),
      far: getFarPlace(order, logos.length),
    }));
    let size = 0;
    let frame = 0;
    let lastTime = performance.now();

    const measure = () => {
      size = globe.clientWidth;
      const pixels = Math.min(window.devicePixelRatio, SHARPEST_PIXELS);
      canvas.width = size * pixels;
      canvas.height = size * pixels;
      context.scale(pixels, pixels);
      const { color } = getComputedStyle(canvas);
      context.strokeStyle = color;
      context.fillStyle = color;
    };

    const draw = (time: number) => {
      const seconds = Math.min(LONGEST_FRAME, Math.max(0, (time - lastTime) / 1000));
      lastTime = time;

      if (!spin.isDragging) {
        const restingSpeed = isStill ? 0 : spin.isHovered ? HOVER_SPEED : SPIN_SPEED;
        spin.speed += (restingSpeed - spin.speed) * (1 - Math.exp(-seconds * SPEED_EASE));
        spin.turn += spin.speed * seconds;
      }

      const radius = size * RADIUS_SHARE;
      drawGlobeSurface(context, size, radius, spin.turn);

      items.forEach((item, order) => {
        const target = logos[order].folderIndex === selectedIndex ? 1 : 0;
        const previous = nearnessRef.current[order] ?? 0;
        const nearness = isStill ? target : previous + (target - previous) * (1 - Math.exp(-seconds * GROUP_EASE));
        nearnessRef.current[order] = nearness;

        const place = mixPlaces(places[order].far, places[order].near, nearness);
        place.longitude += spin.turn;
        const { depth } = projectPlace(place);
        const isVisible = depth > HIDDEN_DEPTH;
        item.style.visibility = isVisible ? "visible" : "hidden";
        if (!isVisible) return;

        const edgeFade = Math.min(1, (depth - HIDDEN_DEPTH) / FADE_DEPTH);
        item.style.opacity = ((FAR_OPACITY + (1 - FAR_OPACITY) * nearness) * edgeFade).toFixed(3);
        item.style.transform = getSurfaceMatrix(place, radius, FAR_SCALE + (1 - FAR_SCALE) * nearness);
      });

      frame = requestAnimationFrame(draw);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(globe);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [logos, selectedIndex, isRunning, isStill]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    Object.assign(motionRef.current, {
      isDragging: true,
      speed: 0,
      pointerX: event.clientX,
      pointerTime: event.timeStamp,
    });
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const spin = motionRef.current;
    if (!spin.isDragging) return;
    const angle = (event.clientX - spin.pointerX) / (event.currentTarget.clientWidth * RADIUS_SHARE);
    const seconds = Math.max(0.008, (event.timeStamp - spin.pointerTime) / 1000);
    const speed = spin.speed * 0.6 + (angle / seconds) * 0.4;
    spin.turn += angle;
    spin.speed = Math.max(-FASTEST_SPIN, Math.min(FASTEST_SPIN, speed));
    spin.pointerX = event.clientX;
    spin.pointerTime = event.timeStamp;
  };

  const handlePointerEnd = () => {
    motionRef.current.isDragging = false;
  };

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    motionRef.current.isHovered = event.pointerType === "mouse";
  };

  const handlePointerLeave = () => {
    motionRef.current.isHovered = false;
  };

  return {
    globeRef,
    canvasRef,
    listRef,
    pointerHandlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerEnd,
      onPointerCancel: handlePointerEnd,
      onPointerEnter: handlePointerEnter,
      onPointerLeave: handlePointerLeave,
    },
  };
}
