import { useRef } from "react";

// Spotlight card: border glow follows the cursor (Raycast style).
// Pointer position goes to CSS vars via rAF, never React state.
export default function Card({ children, className = "", ...props }) {
  const ref = useRef(null);
  const raf = useRef(0);

  const onMove = (e) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${clientX - r.left}px`);
      el.style.setProperty("--my", `${clientY - r.top}px`);
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group/card relative rounded-card border border-slate-200 bg-white shadow-card ${className}`}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-card opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
        style={{
          background:
            "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgb(124 58 237 / 0.14), transparent 65%)",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
