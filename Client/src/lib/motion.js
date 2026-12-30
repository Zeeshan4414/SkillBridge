// Shared motion tokens — one language across auth.
// Durations: micro 0.18s, standard 0.28s, entrance 0.42s.
// Springs: soft (layout/bridge travel), snappy (controls).
// Transform/opacity only; entrances settle within ~600ms.
export const EASE_OUT = [0.22, 1, 0.36, 1];

export const DURATION = { micro: 0.18, standard: 0.28, entrance: 0.42 };

export const SPRING_SOFT = { type: "spring", stiffness: 140, damping: 20 };
export const SPRING_SNAPPY = { type: "spring", stiffness: 380, damping: 28 };
// Back-compat alias for control springs.
export const SPRING = SPRING_SNAPPY;

// No blur, travel <=16px: nested filter layers were the expensive
// part of the old entrance and read as mush, not choreography.
export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.entrance, ease: EASE_OUT },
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
    transition: { duration: DURATION.standard, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: DURATION.micro, ease: "easeIn" },
  },
};
