// Deterministic password-eye states.
//
// The eye depends ONLY on whether the password is shown (and the
// transient success moment). It deliberately does not depend on
// focus, typing, timers or blink intervals: those made the previous
// eye appear stuck open or stuck closed. Same inputs -> same state,
// every render.
//
//   hidden  (show=false) -> "closed": lid down, slash drawn
//   shown   (show=true)  -> "open":   lid up, pupil visible, no slash
//   success              -> "success": lid up, check, no slash

export function getPasswordEyeState({ show, success = false }) {
  if (success) return "success";
  return show ? "open" : "closed";
}

// Visual targets per state. The eyelid is a path clipped to the eye
// almond; only its lower edge moves, top-down like a real eyelid.
export const EYE_VISUALS = {
  closed: {
    // Lid edge swept down past the centre: eye fully closed.
    lidD: "M2 12 Q12 4.5 22 12 Q12 15.5 2 12 Z",
    pupilOpacity: 0,
    pupilScaleY: 0.15,
    slash: 1,
    check: 0,
  },
  open: {
    // Lid edge tucked up under the top outline: eye fully open.
    lidD: "M2 12 Q12 4.5 22 12 Q12 6.4 2 12 Z",
    pupilOpacity: 1,
    pupilScaleY: 1,
    slash: 0,
    check: 0,
  },
  success: {
    lidD: "M2 12 Q12 4.5 22 12 Q12 6.4 2 12 Z",
    pupilOpacity: 0,
    pupilScaleY: 0.15,
    slash: 0,
    check: 1,
  },
};
