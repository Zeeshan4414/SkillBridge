import { useRef, useState } from "react";
import { motion as Motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

// Magnetic primary button: drifts toward the cursor on fine pointers,
// label parallaxes slightly more. Springs back on leave. Disabled under
// reduced motion / touch (no hover). Loading state blocks double submit.
export default function Button({
  children,
  loading = false,
  disabled = false,
  className = "",
  onClick,
  ...props
}) {
  const [ripples, setRipples] = useState([]);
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 16, mass: 0.15 });
  const sy = useSpring(y, { stiffness: 180, damping: 16, mass: 0.15 });

  const onMove = (e) => {
    if (reduce || !ref.current || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.38);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.55);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Click ripple from the exact press point; removed after it fades.
  const handleClick = (e) => {
    if (!reduce && ref.current) {
      const r = ref.current.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2;
      const id = Date.now() + Math.random();
      setRipples((list) => [...list, { id, x: e.clientX - r.left, y: e.clientY - r.top, size }]);
      setTimeout(() => setRipples((list) => list.filter((rp) => rp.id !== id)), 700);
    }
    onClick?.(e);
  };

  return (
    <Motion.button
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={handleClick}
      whileHover={disabled || loading ? undefined : { scale: 1.035 }}
      whileTap={disabled || loading ? undefined : { scale: 0.95 }}
      disabled={disabled || loading}
      aria-busy={loading}
      className={`sb-btn-gradient sb-border-beam group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-field bg-gradient-to-r from-brand-600 via-fuchsia-500 to-accent-500 px-6 py-4 text-base font-bold text-white shadow-[0_16px_44px_-10px_rgba(124,58,237,0.75)] transition-[filter,box-shadow] duration-200 hover:brightness-115 hover:shadow-[0_22px_54px_-10px_rgba(217,70,239,0.7)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/40 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      {/* shine sweeps by itself on a loop (pause built into keyframes) */}
      <span aria-hidden="true" className="sb-shine-loop pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent" />
      {loading && (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
        />
      )}
      {ripples.map((rp) => (
        <span
          key={rp.id}
          aria-hidden="true"
          className="sb-ripple"
          style={{ left: rp.x, top: rp.y, width: rp.size, height: rp.size }}
        />
      ))}
      <span className="relative">{children}</span>
    </Motion.button>
  );
}
