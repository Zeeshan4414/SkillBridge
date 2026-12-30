import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion as Motion, useAnimationControls, useReducedMotion } from "motion/react";
import { EyeIcon } from "@heroicons/react/24/outline";

// Labeled input with inline error (slides down), focus glow, and a
// show/hide toggle for passwords. Error shakes once via key change.
export default function Input({
  label,
  error,
  icon: Icon,
  type = "text",
  className = "",
  ...props
}) {
  const id = useId();
  const [show, setShow] = useState(false);
  const [ripples, setRipples] = useState([]);
  const reduce = useReducedMotion();
  const pop = useAnimationControls();
  const firstToggle = useRef(true);

  // Password dots/text pop subtly on show/hide. Native inputs cannot
  // animate per character, so the whole field scales a touch and the
  // dot letter-spacing eases instead (see input className).
  useEffect(() => {
    if (firstToggle.current) {
      firstToggle.current = false;
      return;
    }
    if (!reduce) pop.start({ scale: [1, 1.018, 1], transition: { duration: 0.32, ease: "easeOut" } });
  }, [show, pop, reduce]);

  useEffect(() => {
    if (error && !reduce) pop.start({ x: [0, -11, 11, -7, 7, -3, 0], transition: { duration: 0.45 } });
  }, [error, pop, reduce]);

  const toggleShow = (e) => {
    if (!reduce) {
      const r = e.currentTarget.getBoundingClientRect();
      const id = Date.now() + Math.random();
      setRipples((list) => [...list, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
      setTimeout(() => setRipples((list) => list.filter((rp) => rp.id !== id)), 700);
    }
    setShow((v) => !v);
  };
  const isPassword = type === "password";
  const inputType = isPassword && show ? "text" : type;
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <Motion.div animate={pop}
        transition={{ duration: 0.45 }}
        className="group relative"
      >
        {Icon && (
          /* z-10 + colour-only focus change: icon must always stay visible.
             (Previously the input's focus transform painted its white
             background over the icon, making it disappear on click.) */
          <Icon aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-slate-400 transition-colors duration-200 group-focus-within:text-brand-600" />
        )}
        <input
          id={id}
          type={inputType}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          style={isPassword ? { letterSpacing: show ? "0em" : "0.22em" } : undefined}
          className={`w-full rounded-field border-2 bg-white py-3.5 text-[15px] text-slate-900 placeholder:tracking-normal placeholder:text-slate-400 transition-[border-color,box-shadow,letter-spacing] duration-300 focus:outline-none focus:ring-4 ${
            Icon ? "pl-11" : "pl-4"
          } ${isPassword ? "pr-12" : "pr-4"} ${
            error
              ? "border-red-400 focus:border-red-400 focus:shadow-[0_14px_36px_-12px_rgba(239,68,68,0.55)] focus:ring-red-500/20"
              : "border-slate-300 hover:border-brand-300 focus:border-brand-500 focus:shadow-[0_14px_36px_-12px_rgba(124,58,237,0.6)] focus:ring-brand-500/25"
          }`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={toggleShow}
            aria-label={show ? "Hide password" : "Show password"}
            aria-pressed={show}
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 overflow-hidden rounded-full p-2 text-slate-400 transition-colors hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50"
          >
            {ripples.map((rp) => (
              <span
                key={rp.id}
                aria-hidden="true"
                className="sb-ripple sb-ripple-brand"
                style={{ left: rp.x, top: rp.y, width: 72, height: 72 }}
              />
            ))}
            {/* eye morphs on toggle: rotate + scale + crossfade, and the
                slash draws itself across when the password is hidden */}
            <Motion.span
              key={show ? "shown" : "hidden"}
              initial={reduce ? false : { rotate: -70, scale: 0.55, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 420, damping: 20 }}
              className="relative block h-5 w-5"
            >
              <EyeIcon aria-hidden="true" className="h-5 w-5" />
              <Motion.span
                aria-hidden="true"
                initial={false}
                animate={{ scaleX: show ? 0 : 1, opacity: show ? 0 : 1 }}
                transition={{ duration: 0.28, ease: [0.65, 0, 0.35, 1], delay: show ? 0 : 0.08 }}
                className="absolute left-1/2 top-1/2 h-[2px] w-[130%] origin-left -translate-x-1/2 -translate-y-1/2 -rotate-45 rounded-full bg-current"
              />
            </Motion.span>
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
