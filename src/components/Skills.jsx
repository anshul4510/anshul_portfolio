import React, { lazy, Suspense } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { content } from '../data/content';
import GraphGrid from './motifs/GraphGrid';
import SectionWrapper from './SectionWrapper';
import styles from './Skills.module.css';

const SkillsTimingSheet = lazy(() => import('./SkillsTimingSheet'));

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  // Heading entrance with skew
  const headingVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20, skewY: shouldReduceMotion ? 0 : 2 },
    visible: { opacity: 1, y: 0, skewY: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <SectionWrapper
      id="skills"
      sectionIndex="03"
      motif={<GraphGrid />}
      className={`${styles.skillsSection} section`}
    >
      <div className={`${styles.contentWrapper} container`}>
        {/* Section Header */}
        <motion.div
          className={`section-header ${styles.headerOverride}`}
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <span className="section-label">§03 — (0, 3) DEPENDENCY GRAPH</span>
          <h2 className="section-title">Skills &amp; Capabilities</h2>
        </motion.div>

        <div className={styles.constellationContainer}>
          <Suspense fallback={<div className={styles.loadingPulse} />}>
            <SkillsTimingSheet />
          </Suspense>
        </div>
      </div>
    </SectionWrapper>
  );
}

