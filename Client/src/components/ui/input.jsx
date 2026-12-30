import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion as Motion, useAnimationControls, useReducedMotion } from "motion/react";
// Bridge Guardian eye — SkillBridge's own reactive login motif.
// Combines trending patterns without a cartoon mascot: the reactive
// avatar's gaze-following + cover-eyes states, password morph, and
// success reaction, redrawn from the logo itself. The upper eyelid is
// the bridge arc, the pupil is the bridge node (student<->mentor point).
// States: resting (half-open) -> guarded (password focused & hidden:
// arc lowers like a visor, node shrinks = "I'm not looking") -> open
// (revealed: arc lifts, node pupil follows the caret) -> success
// (node morphs into a drawn check).
function AnimatedEye({ state, pupilX, reduce }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const grad = `sb-eye-grad-${uid}`;
  const lidY = state === "guarded" ? 5.2 : state === "resting" ? 1.6 : 0;
  const pupilScale = state === "guarded" ? 0.45 : 1;
  const spring = reduce ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 24 };
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={grad} x1="2" y1="12" x2="22" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="55%" stopColor="#d946ef" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      {/* lower deck arc */}
      <path d="M3 13.5S6.5 19 12 19s9-5.5 9-5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" opacity="0.55" />
      {/* node pupil / success check */}
      {state === "success" ? (
        <Motion.path d="M7.5 12.5l3 3 6-6.5" stroke={`url(#${grad})`} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0, scale: 0.6 }} animate={{ pathLength: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }} style={{ transformOrigin: "12px 12px" }} />
      ) : (
        <Motion.g animate={{ x: state === "open" ? pupilX : 0, scale: pupilScale }} transition={spring} style={{ transformOrigin: "12px 12px" }}>
          <circle cx="12" cy="12" r="4.6" fill="none" stroke={`url(#${grad})`} strokeWidth="1.4" opacity="0.75" className={reduce ? undefined : "sb-node-pulse"} style={{ transformBox: "fill-box", transformOrigin: "center" }} />
          <circle cx="12" cy="12" r="3" fill={`url(#${grad})`} />
          <circle cx="13" cy="11" r="0.9" fill="white" opacity="0.95" />
        </Motion.g>
      )}
      {/* bridge-arc eyelid / visor */}
      <Motion.path d="M2.5 12S6 5 12 5s9.5 7 9.5 7" stroke={`url(#${grad})`} strokeWidth="2.1" strokeLinecap="round"
        animate={{ y: lidY }} transition={spring} />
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

const DOT_SLOT = 15; // px per character in the overlay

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
                      initial={reduce ? false : { scale: 0.4, y: -12, rotateX: -95, opacity: 0 }}
                      animate={{ scale: 1, y: 0, rotateX: 0, opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { scale: 0, y: 4, rotateX: 70, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 460, damping: 17, mass: 0.7 }}
                      style={{ transformPerspective: 240 }}
                      className={`sb-dot-3d relative block h-[9px] w-[9px] rounded-full ${success ? "sb-dot-success" : ""}`}
                    >
                      {/* node ring: character lands as a bridge node, ring settles */}
                      {!reduce && (
                        <Motion.span aria-hidden="true" className="absolute inset-0 rounded-full border border-fuchsia-400/70"
                          initial={{ scale: 0.6, opacity: 0.9 }} animate={{ scale: 2.1, opacity: 0 }}
                          transition={{ duration: 0.45, ease: "easeOut" }} />
                      )}
                    </Motion.span>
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
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 text-slate-400 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50"
          >
            <AnimatedEye
              state={success ? "success" : show ? "open" : selection.focused ? "guarded" : "resting"}
              reduce={reduce}
              pupilX={Math.max(-2.4, Math.min(2.4, (selection.start / Math.max(1, String(currentValue).length)) * 4.8 - 2.4))}
            />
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
