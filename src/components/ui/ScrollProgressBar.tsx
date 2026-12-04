import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * Razor-thin 2px architectural reading progress indicator anchored to the Header hairline.
 */
export function ScrollProgressBar() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] bg-[var(--color-brand)]"
    />
  );
}
