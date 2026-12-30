// Shared motion tokens — visible amplitude, short durations.
// Entrances travel 48px with scale + blur so animation clearly reads;
// micro-interactions stay 100-200ms. Transform/opacity only.
export const EASE_OUT = [0.22, 1, 0.36, 1];

export const SPRING = { type: "spring", stiffness: 340, damping: 30 };
export const SPRING_SOFT = { type: "spring", stiffness: 220, damping: 26 };

export const fadeUp = {
  hidden: { opacity: 0, y: 48, scale: 0.94, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: EASE_OUT },
  },
};

export const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.1 } },
};

export const pageTransition = {
  initial: { opacity: 0, y: 44, scale: 0.97, filter: "blur(8px)" },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.45, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    y: -28,
    scale: 0.98,
    filter: "blur(8px)",
    transition: { duration: 0.22, ease: "easeIn" },
  },
};

// Chips / badges pop in with a spring overshoot.
export const popIn = {
  hidden: { opacity: 0, scale: 0.5, y: 18, filter: "blur(4px)" },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 380, damping: 17 },
  },
};
