import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import styles from './SectionWrapper.module.css';

/**
 * SectionWrapper — Adds 3-layer z-depth to every section:
 *   Far layer  : background motif (slow parallax, scroll-linked rotation/opacity)
 *   Mid layer  : oversized section index watermark (medium parallax)
 *   Fore layer : actual content (foreground, fastest scroll)
 *
 * Props:
 *   sectionIndex  — e.g. "01", "02"
 *   motif         — React node for the far-layer motif (ContourLines, etc.)
 *   id            — DOM id for scroll-targeting
 *   className     — extra class(es) for the outer section
 *   vignetteTop   — show top vignette wash
 *   vignetteBottom — show bottom vignette wash
 *   children      — foreground content
 */
export default function SectionWrapper({
  sectionIndex,
  motif,
  id,
  className = '',
  vignetteTop = false,
  vignetteBottom = false,
  children,
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [isNavTransitioning, setIsNavTransitioning] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Far layer: very slow parallax Y shift + subtle rotation
  const farY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [40, -40]);
  const farRotate = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-1.5, 1.5]);
  const farOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.5, 1, 1, 0.5]);

  // Mid layer: intermediate parallax for the watermark
  const midY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [25, -25]);
  const midOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  // Listening to navigation events to trigger target-specific scale-in and wipe transition
  useEffect(() => {
    if (shouldReduceMotion) return;
    
    const handleTransition = (e) => {
      if (e.detail?.sectionId === id) {
        setIsNavTransitioning(true);
        const timer = setTimeout(() => {
          setIsNavTransitioning(false);
        }, 800);
        return () => clearTimeout(timer);
      }
    };
    window.addEventListener('nav-section-transition', handleTransition);
    return () => window.removeEventListener('nav-section-transition', handleTransition);
  }, [id, shouldReduceMotion]);

  const vigClasses = [
    styles.sectionOuter,
    vignetteTop ? styles.vignetteTop : '',
    vignetteBottom ? styles.vignetteBottom : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section ref={ref} id={id} className={vigClasses}>
      {/* Far background layer — motif */}
      <motion.div
        className={styles.farLayer}
        style={{ y: farY, rotate: farRotate, opacity: farOpacity }}
      >
        {motif}
      </motion.div>

      {/* Mid layer — oversized section index watermark */}
      {sectionIndex && (
        <motion.div
          className={styles.midLayer}
          style={{ y: midY, opacity: midOpacity }}
        >
          <span className={styles.indexWatermark}>{sectionIndex}</span>
        </motion.div>
      )}

      {/* Foreground content layer */}
      <motion.div 
        className={styles.foreLayer}
        animate={isNavTransitioning ? {
          scale: [0.96, 1.01, 1],
          opacity: [0.6, 1],
          y: [15, -2, 0]
        } : {}}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </section>
  );
}
