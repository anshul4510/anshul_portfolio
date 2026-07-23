import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import styles from './ContourLines.module.css';

export default function ContourLines() {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Different speeds for different contour layers to simulate 3D parallax depth
  const y1 = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-40, 40]);
  const y2 = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-80, 80]);
  const y3 = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-120, 120]);
  const y4 = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-160, 160]);

  // Continuous scroll-linked rotation and opacity for richer motion
  const rotate1 = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-0.5, 0.5]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0.3, -0.3]);
  const opacity1 = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.02, 0.06, 0.06, 0.02]);
  const opacity2 = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.03, 0.08, 0.08, 0.03]);
  const opacity3 = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.04, 0.1, 0.1, 0.04]);
  const opacity4 = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.06, 0.14, 0.14, 0.06]);
  const x1 = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-15, 15]);

  return (
    <div ref={containerRef} className={styles.contourContainer}>
      <svg
        className={styles.contourSvg}
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Layer 1: Lowest elevation / Ridge outline (very subtle) */}
        <motion.path
          style={{ y: y1, rotate: rotate1, x: x1 }}
          className={styles.contourPath}
          strokeOpacity={opacity1}
          d="M-50,650 C250,550 450,750 750,600 C1050,450 1250,750 1500,680"
        />
        
        {/* Layer 2: Medium-low */}
        <motion.path
          style={{ y: y2, rotate: rotate2 }}
          className={styles.contourPath}
          strokeOpacity={opacity2}
          d="M-50,500 C200,420 400,620 700,480 C1000,340 1200,620 1500,530"
        />

        {/* Layer 3: Median */}
        <motion.path
          style={{ y: y3, rotate: rotate1 }}
          className={styles.contourPath}
          strokeOpacity={opacity3}
          d="M-50,350 C180,280 350,480 650,360 C950,240 1150,480 1500,380"
        />

        {/* Layer 4: High ridge */}
        <motion.path
          style={{ y: y4, rotate: rotate2 }}
          className={styles.contourPath}
          strokeOpacity={opacity4}
          d="M-50,200 C150,150 300,350 600,240 C900,130 1100,350 1500,230"
        />

        {/* Dynamic design: elevation indicators */}
        <motion.text
          style={{ y: y2 }}
          x="200"
          y="440"
          fill="var(--pine)"
          fillOpacity={0.18}
          fontSize="9"
          fontFamily="var(--font-mono)"
        >
          2,100m
        </motion.text>
        
        <motion.text
          style={{ y: y3 }}
          x="650"
          y="350"
          fill="var(--pine)"
          fillOpacity={0.22}
          fontSize="9"
          fontFamily="var(--font-mono)"
        >
          2,250m
        </motion.text>

        <motion.text
          style={{ y: y4 }}
          x="1100"
          y="200"
          fill="var(--pine)"
          fillOpacity={0.25}
          fontSize="9"
          fontFamily="var(--font-mono)"
        >
          2,400m
        </motion.text>
      </svg>
    </div>
  );
}
