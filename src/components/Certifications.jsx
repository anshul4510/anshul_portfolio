import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { content } from '../data/content';
import SectionWrapper from './SectionWrapper';
import styles from './Certifications.module.css';

export default function Certifications() {
  const shouldReduceMotion = useReducedMotion();

  // Heading entrance with skew
  const headingVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 30,
      skewY: shouldReduceMotion ? 0 : 2,
    },
    visible: {
      opacity: 1,
      y: 0,
      skewY: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  // Diagonal wave stagger
  const cardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25, x: shouldReduceMotion ? 0 : 10, scale: shouldReduceMotion ? 1 : 0.98 },
    visible: { opacity: 1, y: 0, x: 0, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
    hover: { scale: 1.02, transition: { duration: 0.3, ease: 'easeOut' } },
    tap: { scale: 0.98 }
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  return (
    <SectionWrapper
      id="certifications"
      sectionIndex="05"
      motif={null}
      className={`${styles.certSection} section`}
    >
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <span className="section-label">§05 — (0, 5) CREDENTIAL VERIFICATION</span>
          <h2 className="section-title">Certifications</h2>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {content.certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              className={styles.certCard}
              variants={cardVariants}
              whileHover={shouldReduceMotion ? "none" : "hover"}
              whileTap={shouldReduceMotion ? "none" : "tap"}
              data-hover-target
            >
              {/* Subtle animated background seal */}
              <motion.div 
                className={styles.sealBadge}
                animate={shouldReduceMotion ? {} : { rotate: 360 }}
                transition={{ duration: 20 + idx * 5, repeat: Infinity, ease: "linear" }}
              >
                <svg viewBox="0 0 100 100" width="80" height="80" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 5 L55 20 L70 15 L65 30 L80 35 L70 45 L85 55 L70 60 L75 75 L60 70 L50 85 L40 70 L25 75 L30 60 L15 55 L30 45 L20 35 L35 30 L30 15 L45 20 Z" fill="none" stroke="var(--pine)" strokeWidth="0.5" strokeOpacity="0.15" />
                  <circle cx="50" cy="45" r="28" fill="none" stroke="var(--pine)" strokeWidth="0.5" strokeOpacity="0.1" strokeDasharray="2 4" />
                </svg>
              </motion.div>

              <div className={styles.cardHeader}>
                <span className={styles.issuerLabel}>{cert.issuer}</span>
                <h3 className={styles.title}>{cert.title}</h3>
              </div>
              <span className={styles.dateLabel}>Issued: {cert.date}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
