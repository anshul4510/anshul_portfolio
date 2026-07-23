import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { content } from '../data/content';
import CircuitTrace from './motifs/CircuitTrace';
import SectionWrapper from './SectionWrapper';
import AnimatedCounter from './AnimatedCounter';
import styles from './Experience.module.css';

const timelineItems = [
  {
    id: "item-1",
    type: 'experience',
    title: content.experience[0].role,
    subtitle: content.experience[0].company,
    location: content.experience[0].location,
    period: content.experience[0].period,
    bullets: content.experience[0].bullets
  },
  {
    id: "item-2",
    type: 'leadership',
    title: content.experience[1].role,
    subtitle: content.experience[1].company,
    location: content.experience[1].location,
    period: content.experience[1].period,
    bullets: content.experience[1].bullets
  },
  {
    id: "item-3",
    type: 'education',
    title: content.education.degree,
    subtitle: content.education.institution,
    location: content.education.location,
    period: content.education.period,
    bullets: [
      `Maintained a high-performance academic index of CGPA: ${content.education.cgpa} / 10.00.`,
      "Enrolled in core Computer Science curriculum focusing on Data Structures & Algorithms, Database Management (DBMS), Operating Systems, and Computer Networks.",
      "Participating in student chapters and social initiatives integrating engineering with sustainability."
    ]
  }
];

// Helper to inject AnimatedCounter for specific known numbers
function parseTextWithCounters(text) {
  const parts = text.split(/(1,800|200|9\.39)/g);
  return parts.map((part, i) => {
    if (part === '1,800') return <AnimatedCounter key={i} target={1800} className={styles.highlightNum} />;
    if (part === '200') return <AnimatedCounter key={i} target={200} className={styles.highlightNum} />;
    if (part === '9.39') return <AnimatedCounter key={i} target={9.39} decimals={2} className={styles.highlightNum} />;
    return part;
  });
}

export default function Experience() {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Timeline path length drawn by scroll
  const pathLength = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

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
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  // Cards slide in from left with stagger
  const cardVariants = {
    hidden: { opacity: 0, x: shouldReduceMotion ? 0 : -40, rotateZ: shouldReduceMotion ? 0 : -1 },
    visible: { opacity: 1, x: 0, rotateZ: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <SectionWrapper
      id="experience"
      sectionIndex="02"
      motif={<CircuitTrace />}
      className={`${styles.experienceSection} section`}
    >
      <div className="container" ref={containerRef}>
        {/* Section Header */}
        <motion.div
          className="section-header"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <span className="section-label">§02 — (0, 2) TRAJECTORY MAP</span>
          <h2 className="section-title">Experience &amp; Education</h2>
        </motion.div>

        <div className={styles.timelineContainer}>
          {/* Continuous Scroll-linked Background Line */}
          {!shouldReduceMotion && (
            <svg className={styles.continuousTrace} viewBox="0 0 2 1000" preserveAspectRatio="none">
              <motion.line
                x1="1"
                y1="0"
                x2="1"
                y2="1000"
                stroke="var(--line-medium)"
                strokeWidth="2"
                style={{ pathLength }}
              />
            </svg>
          )}

          {timelineItems.map((item, index) => {
            return (
              <div key={item.id} className={styles.timelineItem}>
                <div className={styles.traceCol}>
                  <div className={`${styles.nodeMarker} ${styles.nodeMarkerActive}`} />
                  {/* Fallback vertical line for reduced motion / mobile */}
                  {shouldReduceMotion && (
                    <div className={styles.verticalLine} />
                  )}
                </div>

                <motion.div
                  className={styles.cardContent}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  whileTap={{ scale: 0.98 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ delay: index * 0.15 }}
                  data-hover-target
                >
                  <div className={styles.cardHeader}>
                    <div>
                      <h3 className={styles.roleTitle}>{item.title}</h3>
                      <div className={styles.companyName}>{item.subtitle}</div>
                      <div className={styles.locationLabel}>{item.location}</div>
                    </div>

                    <div>
                      <span className={styles.periodLabel}>{item.period}</span>
                    </div>
                  </div>

                  <ul className={styles.bulletList}>
                    {item.bullets.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className={styles.bulletItem}>
                        {parseTextWithCounters(bullet)}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
