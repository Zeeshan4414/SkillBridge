import { useId } from "react";
import { motion as Motion, useReducedMotion } from "motion/react";

// SkillBridge mark: a geometric "S" drawn as one continuous bridge span —
// the upper curve is the arc, the diagonal is the deck, and the white node
// at the centre is the connection point (student <-> mentor). Deep-ink
// squircle tile + violet -> fuchsia -> cyan gradient stroke, so it stays
// legible from a 16px favicon to a large app icon.
const S_PATH =
  "M44.5 20.5 C41 15.5 33 13.5 26.5 16.8 C20 20 20.5 27 27 30 L37 35 C43.5 38 44 45 37.5 48.2 C31 51.5 23 49.5 19.5 44.5";

export default function Logo({
  size = 40,
  animated = false,
  withWordmark = false,
  onDark = false,
  pulse = true,
}) {
  const reduce = useReducedMotion();
  const draw = animated && !reduce;
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const tileId = `sb-tile-${uid}`;
  const markId = `sb-mark-${uid}`;
  const sheenId = `sb-sheen-${uid}`;

  return (
    <span className="inline-flex items-center gap-3" aria-label="SkillBridge">
      <Motion.svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_10px_24px_rgba(124,58,237,0.45)]"
        initial={draw ? { scale: 0.7, rotate: -8, opacity: 0 } : false}
        animate={draw ? { scale: 1, rotate: 0, opacity: 1 } : undefined}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
      >
        <defs>
          <linearGradient id={tileId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2a2160" />
            <stop offset="55%" stopColor="#171233" />
            <stop offset="100%" stopColor="#0b1020" />
          </linearGradient>
          <linearGradient id={markId} x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#c4b5fd" />
            <stop offset="38%" stopColor="#a78bfa" />
            <stop offset="62%" stopColor="#e879f9" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
          <linearGradient id={sheenId} x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect x="2" y="2" width="60" height="60" rx="17" fill={`url(#${tileId})`} />
        <rect x="2" y="2" width="60" height="60" rx="17" fill={`url(#${sheenId})`} />
        <rect
          x="2.75"
          y="2.75"
          width="58.5"
          height="58.5"
          rx="16.25"
          stroke="#ffffff"
          strokeOpacity="0.14"
          strokeWidth="1.5"
        />

        {draw ? (
          <Motion.path
            d={S_PATH}
            stroke={`url(#${markId})`}
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.65, 0, 0.35, 1] }}
          />
        ) : (
          <path
            d={S_PATH}
            stroke={`url(#${markId})`}
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* bridge node at the deck centre; halo ring pulses where
            the logo is the hero (loader/404), off on auth so the
            page keeps only two ambient rhythms */}
        {pulse && (
        <circle
          cx="32"
          cy="32.5"
          r="5.2"
          fill="none"
          stroke="#e879f9"
          strokeWidth="1.6"
          className="sb-node-pulse"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
        )}
        {draw ? (
          <Motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, type: "spring", stiffness: 420, damping: 15 }}
            style={{ originX: "32px", originY: "32.5px" }}
          >
            <circle cx="32" cy="32.5" r="4.4" fill="#ffffff" />
            <circle cx="32" cy="32.5" r="2.1" fill="#7c3aed" />
          </Motion.g>
        ) : (
          <g>
            <circle cx="32" cy="32.5" r="4.4" fill="#ffffff" />
            <circle cx="32" cy="32.5" r="2.1" fill="#7c3aed" />
          </g>
        )}
      </Motion.svg>

      {withWordmark && (
        <span
          className={`text-[22px] font-extrabold leading-none tracking-tight ${
            onDark ? "text-white" : "text-slate-900"
          }`}
        >
          Skill
          <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
            Bridge
          </span>
        </span>
      )}
    </span>
  );
}
