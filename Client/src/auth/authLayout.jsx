import { Link } from "react-router-dom";
import { motion as Motion } from "motion/react";
import Logo from "../components/logo";
import TextReveal from "../components/ui/textReveal";
import BridgeScene from "./bridgeScene";
import { fadeUp } from "../lib/motion";

// "Cross the Bridge" auth shell: one hero object (the bridge), huge
// type with one accent word, calm form sheet overlapping the seam.
// Mobile: hero band on top, form sheet rises over it — bridge progress
// stays visible above the form while typing.
export default function AuthLayout({
  direction = -1,
  headlineBefore,
  headlineAccent,
  stageSubline,
  progress = { done: 0, total: 2, ratio: 0 },
  farLabel,
  success = false,
  title,
  subtitle,
  children,
  footer,
}) {
  return (
    <div className="grid min-h-dvh bg-[#f7f8fc] lg:grid-cols-[55fr_45fr]">
      {/* Stage */}
      <section className="sb-grain relative overflow-hidden bg-ink-900 px-6 pb-16 pt-6 sm:px-10 lg:flex lg:flex-col lg:justify-between lg:p-12 lg:pb-12">
        <div aria-hidden="true" className="sb-aurora-orb absolute left-1/2 top-[38%] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-brand-600/45 blur-[110px]" />
        <div aria-hidden="true" className="sb-dot-drift absolute -inset-8 opacity-40" />

        <Motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <Logo size={44} animated withWordmark onDark />
        </Motion.div>

        <div className="relative z-10 mt-8 lg:mt-0">
          <h2 className="max-w-xl text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-7xl">
            <TextReveal text={headlineBefore} delay={0.1} />{" "}
            <span className="bg-gradient-to-r from-brand-300 via-fuchsia-300 to-accent-400 bg-clip-text italic text-transparent">
              <TextReveal text={headlineAccent} delay={0.35} />
            </span>
          </h2>
          <Motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.7 }}
            className="mt-4 hidden max-w-md text-lg leading-relaxed text-slate-300 lg:block"
          >
            {stageSubline}
          </Motion.p>

          <Motion.div
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.45, type: "spring", stiffness: 120, damping: 18 }}
            className="mt-6 lg:mt-12"
          >
            <BridgeScene progress={progress} farLabel={farLabel} success={success} />
          </Motion.div>
        </div>

        <p className="relative z-10 mt-10 hidden text-sm font-medium tracking-wide text-slate-400 lg:block">
          Projects · Mentors · Goals
        </p>
      </section>

      {/* Form sheet */}
      <main className="relative z-10 -mt-10 flex items-start justify-center px-4 pb-10 sm:px-8 lg:mt-0 lg:items-center lg:px-10 lg:py-10">
        <Motion.div
          initial={{ opacity: 0, x: direction * 64, scale: 0.97, filter: "blur(8px)" }}
          animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
          transition={{ type: "spring", stiffness: 150, damping: 20 }}
          className="w-full max-w-md rounded-[24px] border border-slate-200/80 bg-white p-6 shadow-[0_32px_80px_-24px_rgba(11,16,38,0.35)] sm:p-8 lg:-ml-24"
        >
          <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl">
            <TextReveal text={title} />
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-slate-500">{subtitle}</p>
          <div className="mt-7">{children}</div>
          {footer && <div className="mt-6 text-center text-sm text-slate-500">{footer}</div>}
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
        className="rounded font-semibold text-brand-600 underline-offset-4 transition-colors hover:text-brand-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50"
      >
        {linkText}
      </Link>
    </>
  );
}
