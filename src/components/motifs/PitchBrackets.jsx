import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import styles from './PitchBrackets.module.css';

export default function PitchBrackets() {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Scroll-linked transforms
  const rotate = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0.5, -0.5]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.15, 0.5, 0.5, 0.15]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.99, 1.01, 0.99]);

  return (
    <motion.div
      ref={containerRef}
      className={styles.pitchContainer}
      style={{ rotate, opacity, scale }}
      aria-hidden="true"
    >
      <svg
        className={styles.pitchSvg}
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="bracketPattern" width="300" height="300" patternUnits="userSpaceOnUse">
            {/* Top Left Bracket */}
            <path d="M 0 20 L 0 0 L 20 0" className={styles.bracketPath} />
            {/* Top Right Bracket */}
            <path d="M 280 0 L 300 0 L 300 20" className={styles.bracketPath} />
            {/* Bottom Left Bracket */}
            <path d="M 0 280 L 0 300 L 20 300" className={styles.bracketPath} />
            {/* Bottom Right Bracket */}
            <path d="M 280 300 L 300 300 L 300 280" className={styles.bracketPath} />
            
            {/* Center Field Markers */}
            <circle cx="150" cy="150" r="40" className={styles.centerCircle} />
            <line x1="150" y1="0" x2="150" y2="300" className={styles.centerLine} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bracketPattern)" />
      </svg>
    </motion.div>
  );
}
