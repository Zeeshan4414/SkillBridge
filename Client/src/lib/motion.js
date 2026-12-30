// Shared motion tokens — visible amplitude, short durations.
// Auth is a daily utility page: entrances settle within ~600ms,
// micro-interactions stay 100-200ms. Transform/opacity only.
export const EASE_OUT = [0.22, 1, 0.36, 1];

export const SPRING = { type: "spring", stiffness: 340, damping: 30 };

export const fadeUp = {
  hidden: { opacity: 0, y: 24, scale: 0.97, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.4, ease: EASE_OUT },
  },
};

export const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.02 } },
};

export const pageTransition = {
  initial: { opacity: 0, y: 24, scale: 0.98, filter: "blur(4px)" },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.3, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    y: -16,
    scale: 0.99,
    filter: "blur(4px)",
    transition: { duration: 0.16, ease: "easeIn" },
  },
};
