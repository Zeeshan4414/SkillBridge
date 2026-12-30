// Deterministic password-eye states.
//
// The eye depends ONLY on whether the password is shown (and the
// transient success moment). No focus, typing, timers or blink
// intervals, so it can never get stuck open or closed.
//
//   hidden  (show=false) -> "closed": eyelid closed, curved lid line
//   shown   (show=true)  -> "open":   eyelid open, pupil visible
//   success              -> "success": eyelid open, check
//
// No slash/cross, no eyebrow, no glow: the eyelid itself closes
// and opens, simple like a real eye. Subtle eyelashes ride the lid:
// pointing up when open, sweeping down when closed, always visible.

export function getPasswordEyeState({ show, success = false }) {
  if (success) return "success";
  return show ? "open" : "closed";
}

// The eye outline morphs between an open almond and a single
// curved eyelid line. Both paths share the same command structure
// (M Q Q Z), so Motion interpolates the lid closing/opening.
// Five lashes anchored along the upper lid. Same command structure
// (M Q) in every state so Motion morphs them with the lid: up and
// out when open, down when the lid closes, like a real eye.
const LASHES_OPEN = [
  "M5 9.8 Q4.3 8.3 3.9 6.9",
  "M8 8.6 Q7.6 7.0 7.3 5.4",
  "M12 8.3 Q12 6.6 12 4.9",
  "M16 8.6 Q16.4 7.0 16.7 5.4",
  "M19 9.8 Q19.7 8.3 20.1 6.9",
];
const LASHES_CLOSED = [
  "M5 13.3 Q4.3 14.7 3.9 16.1",
  "M8 14 Q7.6 15.5 7.3 17.0",
  "M12 14.3 Q12 15.9 12 17.5",
  "M16 14 Q16.4 15.5 16.7 17.0",
  "M19 13.3 Q19.7 14.7 20.1 16.1",
];

export const EYE_VISUALS = {
  closed: {
    // Top and bottom edges meet on one downward curve: lid shut.
    eyeD: "M2 12 Q12 16.5 22 12 Q12 16.5 2 12 Z",
    lid: "closed",
    lashes: LASHES_CLOSED,
    pupilOpacity: 0,
    pupilScaleY: 0.1,
    check: 0,
  },
  open: {
    eyeD: "M2 12 Q12 4.5 22 12 Q12 19.5 2 12 Z",
    lid: "open",
    lashes: LASHES_OPEN,
    pupilOpacity: 1,
    pupilScaleY: 1,
    check: 0,
  },
  success: {
    eyeD: "M2 12 Q12 4.5 22 12 Q12 19.5 2 12 Z",
    lid: "open",
    lashes: LASHES_OPEN,
    pupilOpacity: 0,
    pupilScaleY: 0.1,
    check: 1,
  },
};
