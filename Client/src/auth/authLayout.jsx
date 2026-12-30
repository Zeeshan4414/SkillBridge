import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion as Motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";
import { AcademicCapIcon, BellIcon, CheckCircleIcon, FolderIcon } from "@heroicons/react/24/outline";
import Logo from "../components/logo";
import TextReveal from "../components/ui/textReveal";
import { fadeUp, popIn, staggerContainer } from "../lib/motion";

function GlassCard({ className = "", floatClass = "sb-float", depth = 1, delay = 0, mx, my, children }) {
  const x = useTransform(mx, (v) => v * depth * 30);
  const y = useTransform(my, (v) => v * depth * 22);
  return (
    <Motion.div style={{ x, y }} className={`absolute ${className}`}>
      <Motion.div
        initial={{ opacity: 0, y: 70, scale: 0.78, rotate: -4, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: 0, filter: "blur(0px)" }}
        transition={{ delay, type: "spring", stiffness: 160, damping: 17 }}
      >
        <div className={`${floatClass} rounded-2xl border border-white/30 bg-white/12 p-4 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.55)] backdrop-blur-xl`}>
          {children}
        </div>
      </Motion.div>
    </Motion.div>
  );
}

// Split-screen auth shell. Left: aurora brand panel with floating glass
// product cards + cursor parallax (desktop). Right: calm form surface.
// direction: -1 login, +1 register — form slides accordingly.
export default function AuthLayout({ direction = -1, title, subtitle, children, footer }) {
  const panelRef = useRef(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 90, damping: 16 });
  const smy = useSpring(my, { stiffness: 90, damping: 16 });

  const onMove = (e) => {
    if (reduce || !panelRef.current) return;
    const r = panelRef.current.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  return (
    <div className="grid min-h-dvh bg-white lg:grid-cols-[1.05fr_1fr]">
      {/* Brand panel */}
      <section
        ref={panelRef}
        onMouseMove={onMove}
        aria-hidden="true"
        className="sb-grain relative hidden overflow-hidden bg-ink-900 lg:block"
      >
        <div className="sb-aurora-orb absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full bg-brand-600/70 blur-[100px]" />
        <div className="sb-aurora-orb sb-aurora-orb-slow absolute -bottom-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-accent-500/55 blur-[110px]" />
        <div className="sb-aurora-orb absolute left-[38%] top-[42%] h-[340px] w-[340px] rounded-full bg-fuchsia-500/45 blur-[90px]" />
        <div
          aria-hidden="true"
          className="sb-spin-slow absolute -right-40 top-[8%] h-[460px] w-[460px] rounded-full opacity-35 [background:conic-gradient(from_0deg,transparent_0deg,rgba(167,139,250,0.8)_60deg,transparent_130deg,rgba(34,211,238,0.8)_210deg,transparent_290deg)] [mask:radial-gradient(closest-side,transparent_68%,black_69%,black_78%,transparent_79%)]"
        />
        <div aria-hidden="true" className="sb-pulse-glow absolute left-[16%] top-[58%] h-40 w-40 rounded-full bg-fuchsia-400/35 blur-[60px]" />

        <div className="relative z-10 flex h-full flex-col justify-between p-12">
          <Motion.div initial={{ opacity: 0, y: -36, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <Logo size={48} animated withWordmark onDark />
          </Motion.div>

          <div className="max-w-lg">
            <h2 className="text-6xl font-extrabold leading-[1.05] tracking-tight text-white">
              <TextReveal text="Build skills." delay={0.15} />
              <br />
              <span className="bg-gradient-to-r from-brand-300 via-fuchsia-300 to-accent-400 bg-clip-text text-transparent">
                <TextReveal text="Ship projects." delay={0.35} />
              </span>
            </h2>
            <Motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ delay: 0.85 }}
              className="mt-5 text-lg leading-relaxed text-slate-300"
            >
              Plan projects, track goals and get mentor feedback — one workspace
              that keeps your learning moving.
            </Motion.p>
          </div>

          <Motion.ul
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="flex flex-wrap gap-2.5 text-sm text-slate-200"
          >
            {["Project tracking", "Goal milestones", "Mentor feedback", "Notifications"].map((item) => (
              <Motion.li
                key={item}
                variants={popIn}
                whileHover={{ scale: 1.12, y: -3 }}
                className="cursor-default rounded-full border border-white/25 bg-white/12 px-4 py-1.5 font-medium backdrop-blur-md"
              >
                {item}
              </Motion.li>
            ))}
          </Motion.ul>
        </div>

        {/* Floating glass product cards */}
        <GlassCard mx={smx} my={smy} depth={1} delay={0.55} className="right-14 top-28 w-60">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-brand-500/30 p-2 text-brand-200"><FolderIcon className="h-5 w-5" /></span>
            <div>
              <p className="text-sm font-semibold text-white">Portfolio Website</p>
              <p className="text-xs text-slate-300">In progress</p>
            </div>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15">
            <Motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 0.72 }}
              transition={{ duration: 1.6, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full origin-left overflow-hidden rounded-full bg-gradient-to-r from-brand-400 via-fuchsia-400 to-accent-400"
            >
              <span aria-hidden="true" className="sb-shimmer absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            </Motion.div>
          </div>
          <p className="mt-2 text-xs text-slate-300">72% complete</p>
        </GlassCard>

        <GlassCard mx={smx} my={smy} depth={-0.9} delay={0.8} floatClass="sb-float sb-float-slow" className="bottom-44 right-40 w-52">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-accent-500/30 p-2 text-accent-400"><AcademicCapIcon className="h-5 w-5" /></span>
            <div>
              <p className="text-sm font-semibold text-white">React Mastery</p>
              <p className="text-xs text-slate-300">Goal · 8 of 10 lessons</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard mx={smx} my={smy} depth={0.65} delay={1.05} floatClass="sb-float sb-float-fast" className="right-10 top-[46%] w-56">
          <div className="flex items-start gap-3">
            <span className="rounded-xl bg-emerald-500/30 p-2 text-emerald-300"><CheckCircleIcon className="h-5 w-5" /></span>
            <div>
              <p className="text-sm font-semibold text-white">Milestone approved</p>
              <p className="text-xs text-slate-300">Your mentor reviewed your work</p>
            </div>
            <BellIcon className="ml-auto h-4 w-4 text-slate-300" />
          </div>
        </GlassCard>
      </section>

      {/* Form panel */}
      <main className="relative flex items-center justify-center overflow-hidden px-5 py-10 sm:px-10">
        <div aria-hidden="true" className="sb-aurora-orb absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-300/70 blur-[90px] lg:hidden" />
        <div aria-hidden="true" className="sb-aurora-orb sb-aurora-orb-slow absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-accent-400/40 blur-[90px] lg:hidden" />

        <Motion.div
          initial={{ opacity: 0, x: direction * 120, scale: 0.95, filter: "blur(10px)" }}
          animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
          transition={{ type: "spring", stiffness: 150, damping: 20 }}
          className="relative w-full max-w-md"
        >
          <div className="mb-8 lg:hidden">
            <Logo size={44} animated withWordmark />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
            <TextReveal text={title} />
          </h1>
          <p className="mt-2 text-[15px] text-slate-500">{subtitle}</p>
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-7 text-center text-sm text-slate-500">{footer}</div>}
        </Motion.div>
      </main>
    </div>
  );
}

export function AuthFooterLink({ text, to, linkText }) {
  return (
    <>
      {text}{" "}
      <Link
        to={to}
        className="font-semibold text-brand-600 underline-offset-4 transition-colors hover:text-brand-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 rounded"
      >
        {linkText}
      </Link>
    </>
  );
}
