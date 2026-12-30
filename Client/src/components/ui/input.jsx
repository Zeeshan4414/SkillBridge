import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion as Motion, useAnimationControls, useReducedMotion } from "motion/react";
import { EYE_VISUALS, getPasswordEyeState } from "./password-eye-state.js";

// Professional password eye with exactly two resting states, driven
// only by `show` (see password-eye-state.js):
//   hidden -> lid closed top-down + slash drawn
//   shown  -> lid open, pupil visible, slash removed
// No eyebrow, no blink timer, no focus dependence, so it can never
// get stuck open or closed. Success briefly swaps the pupil for a
// drawn check. All paths share the same command structure, so the
// eyelid morph is a clean interpolation.
function AnimatedEye({ show, success, reduce }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const clip = `sb-eye-clip-${uid}`;
  const state = getPasswordEyeState({ show, success });
  const visual = EYE_VISUALS[state];
  const transition = reduce
    ? { duration: 0 }
    : { duration: 0.28, ease: [0.4, 0, 0.2, 1] };

  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <path d="M2 12 Q12 4.5 22 12 Q12 19.5 2 12 Z" />
        </clipPath>
      </defs>

      {/* eye outline */}
      <path
        d="M2 12 Q12 4.5 22 12 Q12 19.5 2 12 Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />

      <g clipPath={`url(#${clip})`}>
        {/* pupil: scales shut with the lid, opens with it */}
        <Motion.g
          initial={false}
          animate={{ opacity: visual.pupilOpacity, scaleY: visual.pupilScaleY }}
          transition={transition}
          style={{ transformOrigin: "12px 12px" }}
        >
          <circle cx="12" cy="12" r="3.4" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="1.35" fill="currentColor" />
        </Motion.g>

        {/* success check */}
        <Motion.path
          d="M8.2 12.4l2.6 2.6 5-5.4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={{ pathLength: visual.check, opacity: visual.check }}
          transition={transition}
        />

        {/* eyelid: lower edge travels top-down like a real eye */}
        <Motion.path
          fill="currentColor"
          opacity="0.14"
          initial={false}
          animate={{ d: visual.lidD }}
          transition={transition}
        />
      </g>

      {/* slash: drawn only while the password is hidden */}
      <Motion.path
        d="M4.5 4.5 L19.5 19.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        initial={false}
        animate={{ pathLength: visual.slash, opacity: visual.slash }}
        transition={transition}
      />
    </svg>
  );
}

// Labeled input with inline error, a calm focus ring, and — for
// passwords — custom animated masking.
//
// Why custom masking: native password dots cannot animate per
// character. So while hidden, the real <input type="password"> stays
// in place (screen readers, autofill and password managers keep
// working exactly as before) but its glyphs are rendered transparent,
// and an overlay draws one dot per character. Each new dot pops in
// with a small spring; deleting shrinks it away. The native caret and
// selection are hidden too and redrawn in the overlay, aligned to the
// dot slots, so caret/selection always match what the user sees.
// Toggling "show" removes the overlay and the plain text renders
// natively. Nothing here changes the value, name or autocomplete, so
// form behaviour is identical to a plain password field.

const DOT_SLOT = 13; // px per character in the overlay

export default function Input({
  label,
  error,
  icon: Icon,
  type = "text",
  className = "",
  value,
  onChange,
  onSelect,
  onFocus,
  onBlur,
  onKeyUp,
  onClick,
  success = false,
  ...props
}) {
  const id = useId();
  const [show, setShow] = useState(false);
  const [uncontrolled, setUncontrolled] = useState("");
  const [selection, setSelection] = useState({ start: 0, end: 0, focused: false });
  const [viewportW, setViewportW] = useState(0);
  const [offset, setOffset] = useState(0);
  const overlayRef = useRef(null);
  const reduce = useReducedMotion();
  const shake = useAnimationControls();

  const isPassword = type === "password";
  const masked = isPassword && !show;
  const currentValue = value ?? uncontrolled;
  const length = masked ? String(currentValue).length : 0;

  useEffect(() => {
    if (error && !reduce) {
      shake.start({ x: [0, -6, 6, -4, 4, 0], transition: { duration: 0.35 } });
    }
  }, [error, shake, reduce]);

  // Measure the overlay so long passwords can scroll horizontally,
  // keeping the caret in view (like a native input does).
  useEffect(() => {
    if (!masked || !overlayRef.current) return undefined;
    const el = overlayRef.current;
    const measure = () => setViewportW(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [masked]);

  useEffect(() => {
    if (!masked || !viewportW) return;
    const caretX = selection.start * DOT_SLOT;
    const maxOffset = Math.max(0, length * DOT_SLOT - viewportW + DOT_SLOT);
    setOffset((prev) => {
      let next = prev;
      if (caretX - next < 0) next = caretX;
      else if (caretX - next > viewportW - DOT_SLOT) next = caretX - viewportW + DOT_SLOT;
      return Math.min(Math.max(next, 0), maxOffset);
    });
  }, [masked, viewportW, selection.start, length]);

  const syncSelection = (e, focused = selection.focused) => {
    const el = e.currentTarget;
    const len = el.value.length;
    setSelection({
      start: el.selectionStart ?? len,
      end: el.selectionEnd ?? len,
      focused,
    });
  };

  const handleChange = (e) => {
    if (value === undefined) setUncontrolled(e.target.value);
    syncSelection(e, true);
    onChange?.(e);
  };

  const errorId = `${id}-error`;
  const hasSelection = selection.end > selection.start;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <Motion.div animate={shake} className="group relative">
        {Icon && (
          /* z-10 + colour-only focus change: icon must always stay visible. */
          <Icon
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-slate-400 transition-colors duration-200 group-focus-within:text-brand-600"
          />
        )}
        <input
          id={id}
          type={isPassword && show ? "text" : type}
          value={value}
          onChange={handleChange}
          onSelect={(e) => { syncSelection(e); onSelect?.(e); }}
          onFocus={(e) => { syncSelection(e, true); onFocus?.(e); }}
          onBlur={(e) => { setSelection((s) => ({ ...s, focused: false })); onBlur?.(e); }}
          onKeyUp={(e) => { syncSelection(e, true); onKeyUp?.(e); }}
          onClick={(e) => { syncSelection(e, true); onClick?.(e); }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`w-full rounded-field border-2 bg-white py-3.5 text-[15px] placeholder:text-slate-400 transition-[border-color,box-shadow] duration-200 focus:outline-none focus:ring-4 ${
            masked
              ? "sb-masked-input text-transparent caret-transparent selection:bg-transparent"
              : "text-slate-900"
          } ${Icon ? "pl-11" : "pl-4"} ${isPassword ? "pr-12" : "pr-4"} ${
            error
              ? "border-red-400 focus:border-red-400 focus:ring-red-500/15"
              : "border-slate-300 hover:border-brand-300 focus:border-brand-500 focus:ring-brand-500/15"
          }`}
          {...props}
        />

        {masked && (
          <Motion.div
            ref={overlayRef}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.15 }}
            className={`pointer-events-none absolute top-0 z-[5] flex h-full items-center overflow-hidden ${
              Icon ? "left-11" : "left-4"
            } right-12`}
          >
            <div
              className="relative flex items-center"
              style={{ transform: `translateX(${-offset}px)` }}
            >
              {hasSelection && (
                <span
                  className="absolute top-1/2 h-6 -translate-y-1/2 rounded-md bg-brand-500/15"
                  style={{
                    left: selection.start * DOT_SLOT - 2,
                    width: (selection.end - selection.start) * DOT_SLOT + 4,
                  }}
                />
              )}
              <AnimatePresence initial={false}>
                {Array.from({ length }, (_, i) => (
                  <Motion.span
                    exit={{ opacity: 0 }}
                    key={i}
                    className="flex shrink-0 items-center justify-center"
                    style={{ width: DOT_SLOT }}
                  >
                    <Motion.span
                      initial={reduce ? false : { scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { scale: 0.5, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 520, damping: 30, mass: 0.55 }}
                      className={`block h-[7px] w-[7px] rounded-full ${success ? "bg-cyan-600" : "bg-slate-700"}`}
                    />
                  </Motion.span>
                ))}
              </AnimatePresence>
              {selection.focused && !hasSelection && (
                <span
                  className="sb-caret absolute top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-full bg-brand-600"
                  style={{ left: selection.start * DOT_SLOT - 1 }}
                />
              )}
            </div>
          </Motion.div>
        )}

        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? "Hide password" : "Show password"}
            aria-pressed={show}
            className={`absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 transition-colors duration-200 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 ${show || success ? "text-brand-600 hover:text-brand-700" : "text-slate-500 hover:text-slate-700"}`}
          >
            <AnimatedEye show={show} success={success} reduce={reduce} />
          </button>
        )}
      </Motion.div>
      <AnimatePresence initial={false}>
        {error && (
          <Motion.p
            id={errorId}
            role="alert"
            initial={{ opacity: 0, height: 0, y: -4 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -4 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden text-sm text-red-600"
          >
            <span className="block pt-1.5">{error}</span>
          </Motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
