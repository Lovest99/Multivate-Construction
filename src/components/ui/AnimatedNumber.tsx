import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

interface AnimatedNumberProps {
  value: number;
  formatter?: (n: number) => string;
  durationMs?: number;
  className?: string;
}

/**
 * Smoothly interpolates numeric transitions in tabular monospace (<= 200ms).
 * Renders instantaneously when prefers-reduced-motion is enabled.
 */
export function AnimatedNumber({
  value,
  formatter = (n) => Math.round(n).toLocaleString("en-US"),
  durationMs = 190,
  className = "",
}: AnimatedNumberProps) {
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const previousRef = useRef(value);

  useEffect(() => {
    const startVal = previousRef.current;
    if (shouldReduceMotion || startVal === value) {
      setDisplay(value);
      previousRef.current = value;
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startVal + (value - startVal) * eased;
      setDisplay(current);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
        previousRef.current = value;
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frameId);
      previousRef.current = value;
    };
  }, [durationMs, shouldReduceMotion, value]);

  return <span className={`font-mono-num ${className}`}>{formatter(display)}</span>;
}
