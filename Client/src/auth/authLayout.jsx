import { useState } from "react";
import { Link, useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion as Motion } from "motion/react";
import Logo from "../components/logo";
import TextReveal from "../components/ui/textReveal";
import BridgeScene from "./bridgeScene";
import { AuthStageContext } from "./auth-stage";
import { DURATION, EASE_OUT, SPRING_SOFT, fadeUp } from "../lib/motion";

// "Cross the Bridge" auth shell: one hero object (the bridge), huge
// type with one accent word, calm form sheet overlapping the seam.
// Mobile: hero band on top, form sheet rises over it — bridge progress
// stays visible above the form while typing.
//
// The shell is a shared layout route: it mounts once for /login and
// /register, so the stage (logo, headline, bridge) never remounts or
// replays on swap. Pages publish their stage state (headline,
// progress, far label) through context and render only the form
// sheet, which slides direction-aware inside the persistent card.
const STAGE_DEFAULTS = {
  "/login": {
    headlineBefore: "Learn by",
    headlineAccent: "building.",
    stageSubline:
      "Pick up your project where you left it — your mentor, goals and milestones are waiting on the other side.",
    progress: { done: 0, total: 2, ratio: 0 },
    farLabel: "Your workspace",
    success: false,
  },
  "/register": {
    headlineBefore: "Build your",
    headlineAccent: "bridge.",
    stageSubline: "Start your first project with a mentor in your corner.",
    progress: { done: 0, total: 3, ratio: 0 },
    farLabel: "Your first project",
    success: false,
  },
};

export default function AuthLayout() {
  const location = useLocation();
  const outlet = useOutlet();
  const [stage, setStage] = useState(
    () => STAGE_DEFAULTS[location.pathname] ?? STAGE_DEFAULTS["/login"],
  );
  const direction = location.pathname === "/register" ? 1 : -1;

  return (
    <AuthStageContext.Provider value={setStage}>
      <div className="grid min-h-dvh bg-[#f7f8fc] lg:grid-cols-[55fr_45fr]">
        {/* Stage — persistent across login/register */}
        <section className="sb-grain relative overflow-hidden bg-ink-900 px-5 pb-12 pt-4 sm:px-10 sm:pb-16 sm:pt-6 lg:flex lg:flex-col lg:justify-between lg:p-12 lg:pb-12">
          {/* One ambient rhythm on auth (slow aurora) + bridge node
              pulse. Centred with left calc: the drift keyframe owns
              transform, so a Tailwind -translate-x-1/2 would be
              overridden and the orb would sit off-centre. */}
          <div aria-hidden="true" className="sb-aurora-orb absolute left-[calc(50%-160px)] top-[38%] h-[320px] w-[320px] rounded-full bg-brand-600/45 blur-[80px]" />

          <Motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.entrance, ease: EASE_OUT }}
            className="relative z-10"
          >
            <Logo size={44} animated withWordmark onDark pulse={false} />
          </Motion.div>

          <div className="relative z-10 mt-4 sm:mt-8 lg:mt-0">
            {/* Decorative stage headline: the form <h1> is the page heading.
                TextReveal stays mounted on swap, so words change in
                place instead of replaying the mask reveal. */}
            <p className="max-w-xl text-[28px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              <TextReveal text={stage.headlineBefore} delay={0.02} />{" "}
              {/* Solid accent, not bg-clip-text: Chromium/WebKit drop
                  gradient-text painting when the text sits in a
                  transformed child (TextReveal), which made the
                  accent word invisible in preview. */}
              <span className="italic text-brand-300">
                <TextReveal text={stage.headlineAccent} delay={0.12} />
              </span>
            </p>
            <Motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ delay: 0.18 }}
              className="mt-4 hidden max-w-md text-lg leading-relaxed text-slate-300 lg:block"
            >
              {stage.stageSubline}
            </Motion.p>

            <Motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, ...SPRING_SOFT }}
              className="mt-3 sm:mt-6 lg:mt-10"
            >
              <BridgeScene progress={stage.progress} farLabel={stage.farLabel} success={stage.success} />
            </Motion.div>
          </div>

          <p className="relative z-10 mt-10 hidden text-sm font-medium tracking-wide text-slate-400 lg:block">
            Projects · Mentors · Goals
          </p>
        </section>

        {/* Form sheet — card persists, only its content slides */}
        <main className="relative z-10 -mt-6 flex items-start justify-center px-4 pb-8 sm:-mt-10 sm:px-8 sm:pb-10 lg:mt-0 lg:items-center lg:px-10 lg:py-10">
          <Motion.div
            initial={{ opacity: 0, x: direction * 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: DURATION.entrance, ease: EASE_OUT }}
            className="w-full max-w-md overflow-hidden rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_32px_80px_-24px_rgba(11,16,38,0.35)] sm:p-8 lg:-ml-24"
          >
            <AnimatePresence mode="wait" initial={false}>
              <Motion.div
                key={location.pathname}
                initial={{ opacity: 0, x: direction * 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -16 }}
                transition={{ duration: DURATION.standard, ease: EASE_OUT }}
              >
                {outlet}
              </Motion.div>
            </AnimatePresence>
          </Motion.div>
        </main>
      </div>
    </AuthStageContext.Provider>
  );
}

// Form-sheet content for one auth page: heading, form, footer link.
export function AuthFormSheet({ title, subtitle, footer, children }) {
  return (
    <>
      <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h1>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-500 sm:mt-2 sm:text-[15px]">{subtitle}</p>
      <div className="mt-5 sm:mt-7">{children}</div>
      {footer && <div className="mt-4 text-center text-sm text-slate-500 sm:mt-6">{footer}</div>}
    </>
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
