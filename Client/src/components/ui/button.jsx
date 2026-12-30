import { AnimatePresence, motion as Motion } from "motion/react";

// Arrow with separate shaft + head (Stripe-style): shaft stretches
// and head glides on hover/focus; idle nudge loop (CSS) keeps motion
// visible on touch devices where hover never fires.
function AnimatedArrow() {
  return (
    <span aria-hidden="true" className="sb-arrow relative inline-flex h-[18px] w-[22px] items-center">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[22px] overflow-visible">
        <path className="sb-arrow-shaft" d="M3 12h13" />
        <path className="sb-arrow-head" d="m12 5 7 7-7 7" />
      </svg>
    </span>
  );
}

// Premium primary button. One calm, attractive motion language:
// gradient shifts on hover, button lifts with a deepening shadow,
// arrow slides forward, a single shine sweeps across on hover only.
// Press settles back down. No magnetic drift, ripple or looping
// effects — those read as gimmicky on a full-width submit button.
export default function Button({
  children,
  loading = false,
  disabled = false,
  showArrow = true,
  className = "",
  ...props
}) {
  const inactive = disabled || loading;
  return (
    <Motion.button
      whileHover={inactive ? undefined : { y: -2, scale: 1.01 }}
      whileTap={inactive ? undefined : { y: 0, scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 26 }}
      disabled={inactive}
      aria-busy={loading}
      className={`sb-btn-premium group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-field bg-gradient-to-r from-brand-700 via-brand-600 to-accent-600 px-6 py-3.5 text-[15px] font-semibold tracking-wide text-white shadow-[0_10px_30px_-10px_rgba(124,58,237,0.65),inset_0_1px_0_rgba(255,255,255,0.25)] hover:shadow-[0_18px_40px_-12px_rgba(124,58,237,0.75),inset_0_1px_0_rgba(255,255,255,0.3)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/40 disabled:cursor-not-allowed disabled:opacity-60 disabled:saturate-50 ${className}`}
      {...props}
    >
      {/* one shine sweep per hover, not a loop */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -translate-x-[160%] -skew-x-[18deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[420%]"
      />
      <AnimatePresence mode="wait" initial={false}>
        {loading ? (
          <Motion.span
            key="loading"
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="relative inline-flex items-center gap-2.5"
          >
            <span
              aria-hidden="true"
              className="h-[18px] w-[18px] animate-spin rounded-full border-2 border-white/35 border-t-white"
            />
            {children}
          </Motion.span>
        ) : (
          <Motion.span
            key="idle"
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="relative inline-flex items-center gap-2"
          >
            {children}
            {showArrow && <AnimatedArrow />}
          </Motion.span>
        )}
      </AnimatePresence>
    </Motion.button>
  );
}
