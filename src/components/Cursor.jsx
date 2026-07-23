import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import styles from './Cursor.module.css';

export default function Cursor() {
  const shouldReduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [label, setLabel] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for the outer reticle ring to create premium lag/momentum
  const springConfig = { damping: 25, stiffness: 250, mass: 0.4 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);
  
  // Trailing dots
  const trail1X = useSpring(mouseX, { damping: 28, stiffness: 200, mass: 0.6 });
  const trail1Y = useSpring(mouseY, { damping: 28, stiffness: 200, mass: 0.6 });
  const trail2X = useSpring(mouseX, { damping: 32, stiffness: 150, mass: 0.8 });
  const trail2Y = useSpring(mouseY, { damping: 32, stiffness: 150, mass: 0.8 });

  useEffect(() => {
    if (shouldReduceMotion) return;

    // Set cursor active class on body to hide the default browser cursor
    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    const handleMouseEnterWindow = () => {
      setIsVisible(true);
    };

    // Global delegation for hover states
    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      // Check if target or parent is interactive
      const interactiveEl = target.closest('a, button, [role="button"], input, textarea, [data-hover-target]');

      if (interactiveEl) {
        setHovered(true);
        const cursorLabel = interactiveEl.getAttribute('data-cursor-label');
        if (cursorLabel) {
          setLabel(cursorLabel);
        } else {
          setLabel("");
        }
      } else {
        setHovered(false);
        setLabel("");
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY, isVisible, shouldReduceMotion]);

  if (shouldReduceMotion || !isVisible) return null;

  // Determine if we should show the label centered inside (for VIEW/READ) or offset
  const isCenteredLabel = label === 'VIEW' || label === 'READ';
  const isHoveredWithLabel = hovered && label;

  return (
    <>
      {/* Outer Reticle Ring */}
      <motion.div
        className={styles.cursorRing}
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: isCenteredLabel ? 2.2 : hovered ? 1.6 : 1.0,
          borderColor: hovered ? 'var(--terracotta)' : 'var(--pine)',
          backgroundColor: isCenteredLabel
            ? 'rgba(31, 92, 78, 0.08)'
            : hovered
              ? 'rgba(217, 107, 59, 0.05)'
              : 'rgba(31, 92, 78, 0.0)',
          width: isCenteredLabel ? '48px' : hovered ? '32px' : '24px',
          height: isCenteredLabel ? '48px' : hovered ? '32px' : '24px',
        }}
        transition={{ type: 'tween', ease: 'easeOut', duration: 0.2 }}
      >
        {/* Render crosshair ticks when NOT hovering */}
        {!hovered && (
          <>
            <div className={`${styles.crosshairLine} ${styles.crosshairLineH}`} />
            <div className={`${styles.crosshairLine} ${styles.crosshairLineV}`} />
          </>
        )}

        {/* Centered label for VIEW/READ — label sits inside the ring */}
        {isCenteredLabel && (
          <motion.span
            className={styles.cursorLabelCenter}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
          >
            {label}
          </motion.span>
        )}

        {/* Offset label for other actions (EXPLORE, OPEN, etc.) */}
        {isHoveredWithLabel && !isCenteredLabel && (
          <motion.span
            className={styles.cursorLabel}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            {label}
          </motion.span>
        )}
      </motion.div>

      {/* Trailing dots */}
      <motion.div 
        className={styles.cursorDot}
        style={{ x: trail1X, y: trail1Y }}
        animate={{ opacity: isCenteredLabel ? 0 : 0.4, scale: 0.8 }}
      />
      <motion.div 
        className={styles.cursorDot}
        style={{ x: trail2X, y: trail2Y }}
        animate={{ opacity: isCenteredLabel ? 0 : 0.2, scale: 0.5 }}
      />

      {/* Inner Pin-Point Dot */}
      <motion.div
        className={styles.cursorDot}
        style={{ x: mouseX, y: mouseY }}
        animate={{
          scale: isCenteredLabel ? 0 : hovered ? 1.5 : 1.0,
          backgroundColor: hovered ? 'var(--terracotta)' : 'var(--terracotta)',
          opacity: isCenteredLabel ? 0 : 1,
        }}
        transition={{ type: 'tween', ease: 'easeOut', duration: 0.1 }}
      />
    </>
  );
}
