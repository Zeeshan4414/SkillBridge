import { useId, useState } from "react";
import { AnimatePresence, motion as Motion } from "motion/react";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";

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
  const isPassword = type === "password";
  const inputType = isPassword && show ? "text" : type;
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <Motion.div
        key={error ? `err-${error}` : "ok"}
        animate={error ? { x: [0, -11, 11, -7, 7, -3, 0] } : { x: 0 }}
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
          className={`w-full rounded-field border-2 bg-white py-3.5 text-[15px] text-slate-900 placeholder:text-slate-400 transition-[border-color,box-shadow] duration-200 focus:outline-none focus:ring-4 ${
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
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"}
            aria-pressed={show}
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-lg p-2 text-slate-400 transition-colors hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50"
          >
            {show ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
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
