import { useEffect } from "react";
import { motion as Motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { bridgePoint } from "./bridge-progress";
import { DURATION, EASE_OUT, SPRING_SOFT } from "../lib/motion";

// The one hero object: a bridge arc from "You" to the far node.
// Segments light up with real form progress; milestone ticks on the
// arc pop as each step completes; the travelling node crosses fully
// on success. One spring MotionValue drives both the lit arc and
// the node, so they can never desync while moving.
export default function BridgeScene({ progress, farLabel = "Your next project", success = false }) {
  const reduce = useReducedMotion();
  const ratio = useMotionValue(0.02);
  const spring = useSpring(ratio, SPRING_SOFT);
  const nodeX = useTransform(spring, (v) => bridgePoint(v).x);
  const nodeY = useTransform(spring, (v) => bridgePoint(v).y);

  useEffect(() => {
    const target = Math.max(progress.ratio, 0.02);
    if (reduce) spring.jump(target);
    else ratio.set(target);
  }, [progress.ratio, ratio, spring, reduce]);

  const milestones = Array.from({ length: progress.total - 1 }, (_, i) => i + 1);

  return (
    <div className="relative mx-auto w-full max-w-[280px] sm:max-w-xl">
      <p className="sr-only" aria-live="polite">
        Bridge progress: {progress.done} of {progress.total} steps complete
      </p>
      <div aria-hidden="true">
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
          {/* hangers light up as progress passes them */}
          {[18, 32, 50, 68, 82].map((x) => {
            const t = (x - 4) / 92;
            const y = (1 - t) ** 2 * 44 + 2 * (1 - t) * t * 4 + t ** 2 * 44;
            const lit = progress.ratio >= t;
            return (
              <Motion.line
                key={x}
                x1={x}
                y1={y}
                x2={x}
                y2="46"
                strokeWidth="0.5"
                initial={false}
                animate={{ stroke: lit ? "rgba(196,181,253,0.55)" : "rgba(255,255,255,0.14)" }}
                transition={{ duration: reduce ? 0 : DURATION.standard }}
              />
            );
          })}
          {/* base arc */}
          <path d="M4 44 Q50 4 96 44" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.6" strokeLinecap="round" />
          {/* progress arc, driven by the shared spring */}
          <Motion.path
            d="M4 44 Q50 4 96 44"
            fill="none"
            stroke="url(#sb-bridge-grad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            style={{
              pathLength: spring,
              filter: success
                ? "drop-shadow(0 0 6px rgba(34,211,238,0.9))"
                : "drop-shadow(0 0 4px rgba(167,139,250,0.55))",
            }}
          />
          {/* milestone ticks on the arc, one per form step */}
          {milestones.map((step) => {
            const point = bridgePoint(step / progress.total);
            const reached = progress.done >= step;
            return (
              <Motion.circle
                key={step}
                cx={point.x}
                cy={point.y}
                r="1.7"
                stroke="#fff"
                strokeWidth="0.6"
                initial={false}
                animate={{
                  scale: reached ? [1, 1.7, 1] : 1,
                  fill: reached ? "#22d3ee" : "rgba(255,255,255,0.35)",
                }}
                transition={{ duration: reduce ? 0 : DURATION.entrance, ease: EASE_OUT }}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              />
            );
          })}
          {/* end nodes */}
          <circle cx="4" cy="44" r="2.6" fill="#8b5cf6" stroke="#fff" strokeWidth="0.8" />
          <circle cx="96" cy="44" r="2.6" fill="#22d3ee" stroke="#fff" strokeWidth="0.8" />
          {/* travelling node: inside the SVG, positioned from the
              same spring as the arc, so it rides the lit tip */}
          <Motion.g style={{ x: nodeX, y: nodeY }}>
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
