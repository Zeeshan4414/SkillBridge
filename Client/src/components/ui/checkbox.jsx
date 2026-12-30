import { motion as Motion, useReducedMotion } from "motion/react";

// Animated checkbox: native input stays for keyboard/screen readers,
// the visible box springs on toggle, gradient fills in and the check
// draws itself. Label darkens on hover; whole row is the hit target.
export default function Checkbox({ label, checked, onChange, name }) {
  const reduce = useReducedMotion();
  return (
    <label className="group inline-flex min-h-11 cursor-pointer select-none items-center gap-2.5 py-2.5">
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <Motion.span
        aria-hidden="true"
        initial={false}
        animate={{ scale: checked ? [1, 1.1, 1] : [1, 0.92, 1] }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className={`relative flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded-md border-2 bg-white transition-[border-color,box-shadow] duration-200 group-hover:border-brand-400 peer-focus-visible:ring-4 peer-focus-visible:ring-brand-500/35 ${
          checked
            ? "border-brand-600 shadow-[0_6px_16px_-6px_rgba(124,58,237,0.8)]"
            : "border-slate-300"
        }`}
      >
        <Motion.span
          initial={false}
          animate={{ opacity: checked ? 1 : 0, scale: checked ? 1 : 0.4 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="absolute inset-0 bg-brand-600"
        />
        <svg viewBox="0 0 12 12" className="relative h-3 w-3" fill="none">
          <Motion.path
            d="M2 6.5 L4.8 9 L10 3"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.28, delay: checked ? 0.06 : 0, ease: "easeOut" }}
          />
        </svg>
      </Motion.span>
      <span
        className={`text-sm transition-colors duration-200 group-hover:text-slate-800 ${
          checked ? "font-medium text-slate-800" : "text-slate-600"
        }`}
      >
        {label}
      </span>
    </label>
  );
}
