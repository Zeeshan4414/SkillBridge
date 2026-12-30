import { Link } from "react-router-dom";
import { motion } from "motion/react";
import Logo from "../components/logo";
import { fadeUp, staggerContainer } from "../lib/motion";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6 text-white">
      {/* aurora background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="sb-aurora-orb absolute -top-32 -left-32 h-96 w-96 rounded-full bg-violet-600/40 blur-3xl" />
        <div className="sb-aurora-orb sb-aurora-orb-slow absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-cyan-500/30 blur-3xl" />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="relative z-10 flex max-w-lg flex-col items-center text-center"
      >
        <motion.div variants={fadeUp} className="sb-float">
          <Logo size={72} animated />
        </motion.div>
        <motion.p
          variants={fadeUp}
          className="mt-8 bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-7xl font-extrabold tracking-tight text-transparent sm:text-8xl"
        >
          404
        </motion.p>
        <motion.h1 variants={fadeUp} className="mt-4 text-2xl font-bold sm:text-3xl">
          This bridge leads nowhere
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-3 text-slate-300">
          The page you are looking for does not exist or may have moved.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap justify-center gap-3">
          <motion.span whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/dashboard"
              className="inline-block rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 font-semibold shadow-lg shadow-violet-900/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              Go to dashboard
            </Link>
          </motion.span>
          <motion.span whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/login"
              className="inline-block rounded-xl border border-white/20 bg-white/5 px-6 py-3 font-semibold backdrop-blur focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              Sign in
            </Link>
          </motion.span>
        </motion.div>
      </motion.div>
    </main>
  );
}
