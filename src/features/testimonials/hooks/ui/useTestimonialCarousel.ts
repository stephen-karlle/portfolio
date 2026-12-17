import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { animate, useMotionValue, useTransform, type AnimationPlaybackControls, type PanInfo } from "motion/react";

import type { Testimonial } from "../../types/testimonial.types";

const PAD = 3;

const TRANSITION_S = 0.8;
const EASE: [number, number, number, number] = [0.65, 0, 0.35, 1];

const DRAG_THRESHOLD_PX = 80;
const DRAG_THRESHOLD_VELOCITY = 300;

export function useTestimonialCarousel(testimonials: Testimonial[]) {
  const count = testimonials.length;

  const slides = [...testimonials.slice(count - PAD), ...testimonials, ...testimonials.slice(0, PAD)];

  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const controlsRef = useRef<AnimationPlaybackControls | null>(null);

  const indexRef = useRef(PAD);

  const [index, setIndex] = useState(PAD);

  const x = useMotionValue(0);
  const hasDraggedRef = useRef(false);

  const position = useTransform(x, (current) => {
    const wrapper = wrapperRef.current;
    const slide = trackRef.current?.children[0];
    const nextSlide = trackRef.current?.children[1];

    if (!wrapper || !(slide instanceof HTMLElement) || !(nextSlide instanceof HTMLElement)) return PAD;

    const step = nextSlide.offsetLeft - slide.offsetLeft;
    return (wrapper.offsetWidth / 2 - slide.offsetWidth / 2 - current) / step;
  });

  const activeIndex = (((index - PAD) % count) + count) % count;

  const centerOf = useCallback((targetIndex: number) => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;

    if (!wrapper || !track) return 0;

    const slideEl = track.children[targetIndex];

    if (!(slideEl instanceof HTMLElement)) return 0;

    const slideCenter = slideEl.offsetLeft + slideEl.offsetWidth / 2;

    return wrapper.offsetWidth / 2 - slideCenter;
  }, []);

  const goToIndex = useCallback(
    (target: number, animated = true) => {
      controlsRef.current?.stop();

      indexRef.current = target;
      setIndex(target);

      const destination = centerOf(target);

      const settleIfClone = () => {
        if (target >= PAD && target < PAD + count) {
          return;
        }

        const real = PAD + ((((target - PAD) % count) + count) % count);

        indexRef.current = real;
        setIndex(real);

        x.set(centerOf(real));
      };

      if (!animated) {
        x.set(destination);
        settleIfClone();
        return;
      }

      controlsRef.current = animate(x, destination, {
        duration: TRANSITION_S,
        ease: EASE,
        onComplete: settleIfClone,
      });
    },
    [centerOf, count, x],
  );

  const goNext = useCallback(() => {
    goToIndex(indexRef.current + 1);
  }, [goToIndex]);

  const goPrev = useCallback(() => {
    goToIndex(indexRef.current - 1);
  }, [goToIndex]);

  const goToActive = useCallback(
    (i: number) => {
      goToIndex(i + PAD);
    },
    [goToIndex],
  );

  useLayoutEffect(() => {
    x.set(centerOf(indexRef.current));
  }, [centerOf, x]);

  useEffect(() => {
    const wrapper = wrapperRef.current;

    if (!wrapper) return;

    const observer = new ResizeObserver(() => {
      controlsRef.current?.stop();
      x.set(centerOf(indexRef.current));
    });

    observer.observe(wrapper);

    return () => observer.disconnect();
  }, [centerOf, x]);

  useEffect(() => {
    return () => {
      controlsRef.current?.stop();
    };
  }, []);

  const handleDragStart = () => {
    hasDraggedRef.current = true;
    controlsRef.current?.stop();
  };

  const handlePointerDown = () => {
    hasDraggedRef.current = false;
  };

  const handleClickCapture = (event: ReactMouseEvent) => {
    if (!hasDraggedRef.current) return;
    event.preventDefault();
    event.stopPropagation();
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -DRAG_THRESHOLD_PX || info.velocity.x < -DRAG_THRESHOLD_VELOCITY) {
      goNext();
      return;
    }

    if (info.offset.x > DRAG_THRESHOLD_PX || info.velocity.x > DRAG_THRESHOLD_VELOCITY) {
      goPrev();
      return;
    }

    goToIndex(indexRef.current);
  };

  return {
    slides,
    index,
    activeIndex,
    x,
    position,
    wrapperRef,
    trackRef,
    goNext,
    goPrev,
    goToActive,
    goToIndex,
    handlePointerDown,
    handleClickCapture,
    handleDragStart,
    handleDragEnd,
  };
}
