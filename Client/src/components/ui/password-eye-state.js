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
// and opens, simple like a real eye.

export function getPasswordEyeState({ show, success = false }) {
  if (success) return "success";
  return show ? "open" : "closed";
}

// The eye outline morphs between an open almond and a single
// curved eyelid line. Both paths share the same command structure
// (M Q Q Z), so Motion interpolates the lid closing/opening.
export const EYE_VISUALS = {
  closed: {
    // Top and bottom edges meet on one downward curve: lid shut.
    eyeD: "M2 12 Q12 16.5 22 12 Q12 16.5 2 12 Z",
    lid: "closed",
    pupilOpacity: 0,
    pupilScaleY: 0.1,
    check: 0,
  },
  open: {
    eyeD: "M2 12 Q12 4.5 22 12 Q12 19.5 2 12 Z",
    lid: "open",
    pupilOpacity: 1,
    pupilScaleY: 1,
    check: 0,
  },
  success: {
    eyeD: "M2 12 Q12 4.5 22 12 Q12 19.5 2 12 Z",
    lid: "open",
    pupilOpacity: 0,
    pupilScaleY: 0.1,
    check: 1,
  },
};
