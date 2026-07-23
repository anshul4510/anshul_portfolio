import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, useSpring, useMotionValue } from 'framer-motion';
import styles from './GraphGrid.module.css';

export default function GraphGrid() {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Scroll-linked subtle opacity and position shift
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 0.7, 0.7, 0.3]);
  const scrollY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-10, 10]);

  // Cursor Magnetism
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 40, stiffness: 150, mass: 1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  
  const rotateX = useTransform(smoothY, [-1, 1], [3, -3]);
  const rotateY = useTransform(smoothX, [-1, 1], [-3, 3]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const handleMouseMove = (e) => {
      // Normalize to -1 to 1
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY, shouldReduceMotion]);

  return (
    <motion.div
      ref={containerRef}
      className={styles.gridContainer}
      style={{ 
        opacity, 
        y: scrollY,
        rotateX: shouldReduceMotion ? 0 : rotateX,
        rotateY: shouldReduceMotion ? 0 : rotateY,
        perspective: 1000
      }}
    >
      <svg className={styles.gridSvg} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Minor grid pattern (10px x 10px) */}
          <pattern id="minorGrid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="var(--chalk-blue)" strokeWidth="0.5" strokeOpacity="0.04" />
          </pattern>
          {/* Major grid pattern (50px x 50px) */}
          <pattern id="majorGrid" width="50" height="50" patternUnits="userSpaceOnUse">
            <rect width="50" height="50" fill="url(#minorGrid)" />
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="var(--chalk-blue)" strokeWidth="1" strokeOpacity="0.1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#majorGrid)" />
      </svg>
    </motion.div>
  );
}
