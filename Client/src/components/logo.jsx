import { motion as Motion } from "motion/react";

// Bridge-arc mark: two pillars joined by an arc, drawn on mount when animated.
export default function Logo({ size = 40, animated = false, withWordmark = false }) {
  const arcProps = animated
    ? {
        initial: { pathLength: 0 },
        animate: { pathLength: 1 },
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
      }
    : {};
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="SkillBridge">
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="sb-grad" x1="0" y1="0" x2="48" y2="48">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#sb-grad)" />
        {/* arc */}
        {animated ? (
          <Motion.path
            d="M12 32 Q24 14 36 32"
            stroke="#fff"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            {...arcProps}
          />
        ) : (
          <path d="M12 32 Q24 14 36 32" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        )}
        <line x1="12" y1="32" x2="12" y2="37" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="36" y1="32" x2="36" y2="37" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="24" cy="21.5" r="2.6" fill="#fff" />
      </svg>
      {withWordmark && (
        <span className="text-xl font-bold tracking-tight text-slate-900">
          Skill<span className="text-violet-600">Bridge</span>
        </span>
      )}
    </span>
  );
}
