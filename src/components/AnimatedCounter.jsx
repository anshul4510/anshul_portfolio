import React, { useEffect, useRef } from 'react';
import { useInView, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/**
 * AnimatedCounter — animates a number counting up on scroll-into-view.
 * Props:
 *   target   — the final numeric value (e.g. 9.39)
 *   decimals — decimal places to show (default 0)
 *   prefix   — text before the number (e.g. "CGPA — ")
 *   suffix   — text after the number (e.g. " / 10.00")
 *   duration — spring damping (lower = longer animation)
 *   className — passed to the wrapping span
 */
export default function AnimatedCounter({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 40,
    stiffness: 100,
    mass: 1,
  });

  useEffect(() => {
    if (isInView) {
      motionValue.set(shouldReduceMotion ? target : target);
      if (!shouldReduceMotion) {
        motionValue.set(target);
      }
    }
  }, [isInView, target, motionValue, shouldReduceMotion]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent =
          prefix + latest.toFixed(decimals) + suffix;
      }
    });
    return unsubscribe;
  }, [springValue, prefix, suffix, decimals]);

  // Set initial text
  const initialText = shouldReduceMotion
    ? prefix + Number(target).toFixed(decimals) + suffix
    : prefix + Number(0).toFixed(decimals) + suffix;

  return <span ref={ref} className={className}>{initialText}</span>;
}
