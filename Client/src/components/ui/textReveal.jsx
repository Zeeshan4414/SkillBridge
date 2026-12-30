import { motion as Motion, useReducedMotion } from "motion/react";
import { DURATION, EASE_OUT } from "../../lib/motion";

// Headline words rise out of overflow-hidden masks, staggered.
export default function TextReveal({ text, className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span key={i} aria-hidden="true" className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] pr-[0.08em] align-bottom">
          <Motion.span
            className="inline-block"
            initial={reduce ? false : { y: "110%", rotate: 2 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: DURATION.entrance, delay: delay + i * 0.04, ease: EASE_OUT }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </Motion.span>
        </span>
      ))}
    </span>
  );
}
