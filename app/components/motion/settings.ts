export const motionTiming = {
  reveal: 0.5,
  exit: 0.2,
  stagger: 0.08,
  layout: 0.24,
  ease: [0.22, 1, 0.36, 1],
} as const;

// Keep long lists responsive, including the last slide in the carousel.
export const staggerDelay = (index: number) =>
  Math.min(index, 3) * motionTiming.stagger;
