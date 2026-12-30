import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion, useReducedMotion } from "motion/react";
import { useLoader } from "../context/loaderContext";
import Logo from "./logo";

// Branded loader: logo draw-in + progress line over aurora backdrop.
// Only renders while real work is loading (no fake route-change delay).
export default function GlobalLoader() {
  const { isLoading } = useLoader();
  const reduce = useReducedMotion();
  // Show-delay: fast work (<300ms) never flashes a half-drawn logo.
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!isLoading) {
      setVisible(false);
      return undefined;
    }
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, [isLoading]);

  return (
    <AnimatePresence>
      {visible && (
        <Motion.div
          role="status"
          aria-label="Loading SkillBridge"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-slate-950"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="sb-aurora-orb absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-violet-600/35 blur-3xl" />
            <div className="sb-aurora-orb sb-aurora-orb-slow absolute right-1/4 bottom-1/4 h-72 w-72 rounded-full bg-cyan-500/25 blur-3xl" />
          </div>
          <Motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <Logo size={84} animated />
            <p className="mt-6 text-2xl font-extrabold tracking-tight text-white">
              Skill<span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">Bridge</span>
            </p>
            <div className="mt-6 h-1 w-44 overflow-hidden rounded-full bg-white/10">
              <Motion.div
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                animate={reduce ? { x: "50%" } : { x: ["-100%", "220%"] }}
                transition={reduce ? { duration: 0 } : { duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
