import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion as Motion, useAnimationControls, useReducedMotion } from "motion/react";
// 3D eye: pupil follows the caret, eyelid blinks periodically,
// toggle flips rotateY to the slashed state. Professional, small.
function AnimatedEye({ open, pupilX, reduce }) {
  return (
    <Motion.span
      animate={reduce ? undefined : { rotateY: open ? 0 : 180 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      style={{ transformPerspective: 400, transformStyle: "preserve-3d" }}
      className="relative block h-5 w-5"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 overflow-visible" aria-hidden="true">
        <g className={reduce ? undefined : "sb-eye-blink"}>
          <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
          <Motion.circle
            cx="12" cy="12" r="3.2"
            fill="currentColor" stroke="none"
            animate={{ x: pupilX }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          />
          <circle cx="13.1" cy="10.9" r="0.9" fill="white" stroke="none" opacity="0.9" />
        </g>
        <Motion.path
          d="M4 4l16 16"
          initial={false}
          animate={{ pathLength: open ? 0 : 1, opacity: open ? 0 : 1 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        />
      </svg>
    </Motion.span>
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
                      className="sb-dot-3d block h-[9px] w-[9px] rounded-full"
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
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 text-slate-400 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50"
          >
            <AnimatedEye
              open={show}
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
