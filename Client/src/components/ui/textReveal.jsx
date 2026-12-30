import { motion as Motion } from "motion/react";
import { EASE_OUT } from "../../lib/motion";

// Headline words rise out of overflow-hidden masks, staggered.
export default function TextReveal({ text, className = "", delay = 0 }) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <Motion.span
            className="inline-block will-change-transform"
            initial={{ y: "115%", rotate: 4 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 0.65, delay: delay + i * 0.055, ease: EASE_OUT }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </Motion.span>
        </span>
      ))}
    </span>
  );
}
