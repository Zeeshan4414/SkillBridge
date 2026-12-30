import { motion as Motion } from "motion/react";
import { EASE_OUT } from "../../lib/motion";

// Headline words rise out of overflow-hidden masks, staggered.
export default function TextReveal({ text, className = "", delay = 0 }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <Motion.span
            className="inline-block will-change-transform"
            initial={{ y: "130%", rotate: 9, filter: "blur(8px)" }}
            animate={{ y: "0%", rotate: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, delay: delay + i * 0.1, ease: EASE_OUT }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </Motion.span>
        </span>
      ))}
    </span>
  );
}
