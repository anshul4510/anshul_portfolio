import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { content } from '../data/content';
import CircuitTrace from './motifs/CircuitTrace';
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

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      x: shouldReduceMotion ? 0 : 30 
    },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        duration: 0.6, 
        ease: [0.16, 1, 0.3, 1] 
      }
    }
  };

  const lineVariants = {
    hidden: { scaleY: 0 },
    visible: { 
      scaleY: 1,
      transition: { 
        duration: 1.0, 
        ease: "easeInOut" 
      }
    }
  };

  return (
    <section className={`${styles.experienceSection} section`} id="experience">
      {/* Circuit Trace ambient backdrop */}
      <CircuitTrace />
      
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">§02 — (0, 2) TRAJECTORY MAP</span>
          <h2 className="section-title">Experience &amp; Education</h2>
        </div>

        <div className={styles.timelineContainer}>
          {timelineItems.map((item, index) => {
            const isLast = index === timelineItems.length - 1;
            
            return (
              <div key={item.id} className={styles.timelineItem}>
                {/* Timeline Column / Circuit Trace Connector */}
                <div className={styles.traceCol}>
                  <div className={`${styles.nodeMarker} ${styles.nodeMarkerActive}`} />
                  
                  {/* Basic vertical line for mobile / fallback */}
                  <motion.div 
                    className={styles.verticalLine}
                    variants={lineVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    style={{ originY: 0 }}
                  />

                </div>

                {/* Timeline Card Content */}
                <motion.div 
                  className={styles.cardContent}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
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
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
