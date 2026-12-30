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
            initial={{ y: "110%", rotate: 4, filter: "blur(4px)" }}
            animate={{ y: "0%", rotate: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, delay: delay + i * 0.05, ease: EASE_OUT }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </Motion.span>
        </span>
      ))}
    </span>
  );
}
