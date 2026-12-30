// Shared motion tokens — visible amplitude, short durations.
// Auth is a daily utility page: entrances settle within ~600ms,
// micro-interactions stay 100-200ms. Transform/opacity only.
export const EASE_OUT = [0.22, 1, 0.36, 1];

export const SPRING = { type: "spring", stiffness: 340, damping: 30 };

// No blur, travel <=16px: nested filter layers were the expensive
// part of the old entrance and read as mush, not choreography.
export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: EASE_OUT },
  },
};

export const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.02 } },
};

export const pageTransition = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.18, ease: "easeIn" },
  },
};
