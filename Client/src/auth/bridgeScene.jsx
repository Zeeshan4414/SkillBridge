import { motion as Motion, useReducedMotion } from "motion/react";
import { bridgePoint } from "./bridge-progress";

// Sparse named skill nodes drifting around the bridge (ambient life,
// never behind the form). CSS float loops, staggered delays.
const NODES = [
  { label: "React", left: "8%", top: "12%", delay: "0s" },
  { label: "Node.js", left: "72%", top: "8%", delay: "1.2s" },
  { label: "Mentorship", left: "82%", top: "42%", delay: "0.6s" },
  { label: "Goals", left: "4%", top: "48%", delay: "1.8s" },
];

// The one hero object: a bridge arc from "You" to the far node.
// Segments light up with real form progress; the travelling node
// springs along the arc and crosses fully on success.
export default function BridgeScene({ progress, farLabel = "Your next project", success = false }) {
  const reduce = useReducedMotion();
  const point = bridgePoint(progress.ratio);

  return (
    <div className="relative mx-auto w-full max-w-[280px] sm:max-w-xl">
      <p className="sr-only" aria-live="polite">
        Bridge progress: {progress.done} of {progress.total} steps complete
      </p>
      <div aria-hidden="true">
      {NODES.map((n) => (
        <span
          key={n.label}
          className="sb-float sb-float-slow absolute z-10 hidden rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200 backdrop-blur-md sm:block"
          style={{ left: n.left, top: n.top, animationDelay: n.delay }}
        >
          {n.label}
        </span>
      ))}

      <svg viewBox="0 0 100 56" className="w-full overflow-visible" role="presentation">
        <defs>
          <linearGradient id="sb-bridge-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="55%" stopColor="#d946ef" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        {/* deck */}
        <line x1="2" y1="46" x2="98" y2="46" stroke="rgba(255,255,255,0.18)" strokeWidth="0.7" strokeDasharray="2 2" />
        {/* hangers */}
        {[18, 32, 50, 68, 82].map((x) => {
          const t = (x - 4) / 92;
          const y = (1 - t) ** 2 * 44 + 2 * (1 - t) * t * 4 + t ** 2 * 44;
          return <line key={x} x1={x} y1={y} x2={x} y2="46" stroke="rgba(255,255,255,0.14)" strokeWidth="0.5" />;
        })}
        {/* base arc */}
        <path d="M4 44 Q50 4 96 44" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.6" strokeLinecap="round" />
        {/* progress arc: draws in on arrival, lights with form validity */}
        <Motion.path
          d="M4 44 Q50 4 96 44"
          fill="none"
          stroke="url(#sb-bridge-grad)"
          strokeWidth="2.4"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: Math.max(progress.ratio, 0.02) }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 70, damping: 18 }}
          style={{ filter: success ? "drop-shadow(0 0 6px rgba(34,211,238,0.9))" : "drop-shadow(0 0 4px rgba(167,139,250,0.55))" }}
        />
        {/* end nodes */}
        <circle cx="4" cy="44" r="2.6" fill="#8b5cf6" stroke="#fff" strokeWidth="0.8" />
        <circle cx="96" cy="44" r="2.6" fill="#22d3ee" stroke="#fff" strokeWidth="0.8" />
        {/* travelling node: inside the SVG, in arc coordinates, so
            it can never float off the bridge at any width */}
        <Motion.g
          initial={false}
          animate={{ x: point.x, y: point.y }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 90, damping: 16 }}
        >
          <circle
            r="3.4"
            fill="none"
            stroke="#c4b5fd"
            strokeWidth="0.8"
            className="sb-node-pulse"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
          <circle r="2.7" fill="url(#sb-bridge-grad)" stroke="#fff" strokeWidth="0.9" />
        </Motion.g>
      </svg>

      <div className="mt-1 flex items-start justify-between text-xs font-semibold sm:text-sm">
        <span className="text-slate-300">You</span>
        <span className="text-right text-slate-300">
          {farLabel}
          <span className="block text-[11px] font-medium text-slate-400">
            {progress.done} of {progress.total} steps
          </span>
        </span>
      </div>
      </div>
    </div>
  );
}
