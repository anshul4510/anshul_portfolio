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
          style={{ y: y1 }}
          className={styles.contourPath}
          strokeOpacity={0.04}
          d="M-50,650 C250,550 450,750 750,600 C1050,450 1250,750 1500,680"
        />
        
        {/* Layer 2: Medium-low */}
        <motion.path
          style={{ y: y2 }}
          className={styles.contourPath}
          strokeOpacity={0.06}
          d="M-50,500 C200,420 400,620 700,480 C1000,340 1200,620 1500,530"
        />

        {/* Layer 3: Median */}
        <motion.path
          style={{ y: y3 }}
          className={styles.contourPath}
          strokeOpacity={0.08}
          d="M-50,350 C180,280 350,480 650,360 C950,240 1150,480 1500,380"
        />

        {/* Layer 4: High ridge */}
        <motion.path
          style={{ y: y4 }}
          className={styles.contourPath}
          strokeOpacity={0.11}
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
