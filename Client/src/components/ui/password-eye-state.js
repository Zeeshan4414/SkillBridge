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
// Three short lashes anchored on the lid curve, angled outward.
// Same command structure (M Q) in every state so Motion morphs
// them with the lid: up when open, down when closed, like a real
// eye. (Five long vertical lashes read as a crown, not an eye.)
const LASHES_OPEN = [
  "M6.5 9.2 Q5.9 8.2 5.2 7.4",
  "M12 8.2 Q12 7.1 12 6.1",
  "M17.5 9.2 Q18.1 8.2 18.8 7.4",
];
const LASHES_CLOSED = [
  "M6.5 13.8 Q5.9 14.8 5.2 15.6",
  "M12 14.4 Q12 15.5 12 16.5",
  "M17.5 13.8 Q18.1 14.8 18.8 15.6",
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
