import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { content } from '../data/content';
import ContourLines from './motifs/ContourLines';
import SectionWrapper from './SectionWrapper';
import AnimatedCounter from './AnimatedCounter';
import styles from './About.module.css';

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  // Heading entrance with skew + rotation
  const headingVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 30,
      skewY: shouldReduceMotion ? 0 : 2,
      rotateZ: shouldReduceMotion ? 0 : -1,
    },
    visible: {
      opacity: 1,
      y: 0,
      skewY: 0,
      rotateZ: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  // Body text stagger
  const revealVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  return (
    <SectionWrapper
      id="about"
      sectionIndex="01"
      motif={<ContourLines />}
      className={`${styles.aboutSection} section`}
    >
      <div className="container">
        {/* Labeled coordinate section header */}
        <motion.div
          className="section-header"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <span className="section-label">§01 — (0, 1) SYSTEM IDENTITY</span>
          <h2 className="section-title">Anshul Patel</h2>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Left Column: Biography Prose */}
          <motion.div className={styles.introCol} variants={revealVariants}>
            <h3 className={styles.leadText}>
              {content.about.title}
            </h3>

            {content.about.bio.map((paragraph, index) => (
              <motion.p
                key={index}
                className={styles.paragraph}
                variants={revealVariants}
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>

          {/* Right Column: Key academic records & status */}
          <motion.div className={styles.statsCol} variants={revealVariants}>
            <div className={styles.statsCard} data-hover-target>
              <div className={styles.cardCoords}>LOC [12.97° N, 79.16° E]</div>

              <div className={styles.statItem}>
                <span className={styles.statLabel}>academic status</span>
                <span className={styles.statValue}>{content.education.degree}</span>
                <div className={styles.statSub}>{content.education.institution}</div>
              </div>

              <div className={styles.statItem}>
                <span className={styles.statLabel}>metrics benchmark</span>
                <AnimatedCounter
                  target={parseFloat(content.education.cgpa)}
                  decimals={2}
                  prefix="CGPA — "
                  suffix=" / 10.00"
                  className={styles.statValue}
                />
              </div>

              <div className={styles.statItem}>
                <span className={styles.statLabel}>duration timeline</span>
                <span className={styles.statValue}>{content.education.period}</span>
                <div className={styles.statSub}>Vellore Campus, TN</div>
              </div>

              <div className={styles.statItem}>
                <span className={styles.statLabel}>core focal vectors</span>
                <span className={styles.statValue} style={{ fontSize: '15px', display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' }}>
                  {content.about.roles.map((role, idx) => (
                    <span
                      key={idx}
                      style={{
                        backgroundColor: 'var(--bg-alt)',
                        padding: '2px 8px',
                        borderRadius: '2px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        color: 'var(--pine)',
                        border: '1px solid var(--line-medium)',
                      }}
                    >
                      {role}
                    </span>
                  ))}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
