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
      <section className="sb-grain relative overflow-hidden bg-ink-900 px-5 pb-12 pt-4 sm:px-10 sm:pb-16 sm:pt-6 lg:flex lg:flex-col lg:justify-between lg:p-12 lg:pb-12">
        <div aria-hidden="true" className="sb-aurora-orb absolute left-1/2 top-[38%] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-brand-600/45 blur-[110px]" />
        <div aria-hidden="true" className="sb-dot-drift absolute -inset-8 opacity-40" />

        <Motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <Logo size={44} animated withWordmark onDark />
        </Motion.div>

        <div className="relative z-10 mt-4 sm:mt-8 lg:mt-0">
          {/* Decorative stage headline: the form <h1> is the page heading. */}
          <p className="max-w-xl text-[28px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
            <TextReveal text={headlineBefore} delay={0.02} />{" "}
            {/* Solid accent, not bg-clip-text: Chromium/WebKit drop
                gradient-text painting when the text sits in a
                transformed child (TextReveal), which made the
                accent word invisible in preview. */}
            <span className="italic text-brand-300">
              <TextReveal text={headlineAccent} delay={0.12} />
            </span>
          </p>
          <Motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.25 }}
            className="mt-4 hidden max-w-md text-lg leading-relaxed text-slate-300 lg:block"
          >
            {stageSubline}
          </Motion.p>

          <Motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 140, damping: 20 }}
            className="mt-3 sm:mt-6 lg:mt-10"
          >
            <BridgeScene progress={progress} farLabel={farLabel} success={success} />
          </Motion.div>
        </div>

        <p className="relative z-10 mt-10 hidden text-sm font-medium tracking-wide text-slate-400 lg:block">
          Projects · Mentors · Goals
        </p>
      </section>

      {/* Form sheet */}
      <main className="relative z-10 -mt-6 flex items-start justify-center px-4 pb-8 sm:-mt-10 sm:px-8 sm:pb-10 lg:mt-0 lg:items-center lg:px-10 lg:py-10">
        <Motion.div
          initial={{ opacity: 0, x: direction * 40, scale: 0.98, filter: "blur(4px)" }}
          animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
          transition={{ type: "spring", stiffness: 150, damping: 20 }}
          className="w-full max-w-md rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_32px_80px_-24px_rgba(11,16,38,0.35)] sm:p-8 lg:-ml-24"
        >
          <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl">
            <TextReveal text={title} />
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-500 sm:mt-2 sm:text-[15px]">{subtitle}</p>
          <div className="mt-5 sm:mt-7">{children}</div>
          {footer && <div className="mt-4 text-center text-sm text-slate-500 sm:mt-6">{footer}</div>}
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
        className="inline-flex min-h-11 items-center rounded px-1 font-semibold text-brand-600 underline-offset-4 transition-colors hover:text-brand-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50"
      >
        {linkText}
      </Link>
    </>
  );
}
