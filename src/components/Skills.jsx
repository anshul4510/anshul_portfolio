import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { content } from '../data/content';
import GraphGrid from './motifs/GraphGrid';
import styles from './Skills.module.css';

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      scale: shouldReduceMotion ? 1 : 0.95 
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.5, 
        ease: "easeOut" 
      }
    }
  };

  const categories = [
    {
      id: "languages",
      key: "languages",
      side: "left"
    },
    {
      id: "fundamentals",
      key: "fundamentals",
      side: "right"
    },
    {
      id: "frameworks",
      key: "frameworks",
      side: "left"
    },
    {
      id: "aiml",
      key: "aiml",
      side: "right"
    },
    {
      id: "tools",
      key: "tools",
      side: "left"
    }
  ];

  return (
    <section className={`${styles.skillsSection} section`} id="skills">
      {/* Mathematical Graph Paper Background Motif */}
      <GraphGrid />

      <div className={`${styles.contentWrapper} container`}>
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">§03 — (0, 3) DEPENDENCY GRAPH</span>
          <h2 className="section-title">Skills &amp; Capabilities</h2>
        </div>

        <div className={styles.grid}>
          {/* Mobile spinal line down the side */}
          <div className={styles.mobileSpine} />

          {categories.map((cat, idx) => {
            const data = content.skills[cat.key];
            const isLeft = cat.side === "left";
            const isLast = idx === categories.length - 1;

            return (
              <div key={cat.id} className={styles.row}>
                {/* Left Card Slot */}
                <div className={styles.cardContainer}>
                  {isLeft && (
                    <motion.div 
                      className={`${styles.skillCard} ${styles.leftAlign}`}
                      variants={cardVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-100px" }}
                      data-hover-target
                    >
                      <h3 className={styles.categoryTitle}>{data.category}</h3>
                      <div className={styles.skillsList}>
                        {data.items.map((skill, sIdx) => (
                          <span key={sIdx} className={styles.skillBadge}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Central Connector Col (Desktop only) */}
                <div className={styles.connectorCol}>
                  <svg className={styles.connectorSvg} viewBox="0 0 100 80">
                    {/* Vertical spinal connector */}
                    {!isLast && (
                      <line x1="50" y1="0" x2="50" y2="80" stroke="var(--line-medium)" strokeWidth="1" />
                    )}
                    {idx > 0 && (
                      <line x1="50" y1="0" x2="50" y2="20" stroke="var(--line-medium)" strokeWidth="1" />
                    )}

                    {/* Dynamic Branching Connector Path */}
                    {isLeft ? (
                      // Path branching left at 45 degrees
                      <motion.path
                        d="M 50 40 L 35 55 L 0 55"
                        className={styles.connectorPath}
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                      />
                    ) : (
                      // Path branching right at 45 degrees
                      <motion.path
                        d="M 50 40 L 65 55 L 100 55"
                        className={styles.connectorPath}
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                      />
                    )}

                    {/* Spinal node marker */}
                    <circle cx="50" cy="40" r="3" className={styles.connectorNode} />
                  </svg>
                </div>

                {/* Right Card Slot */}
                <div className={styles.cardContainer}>
                  {!isLeft && (
                    <motion.div 
                      className={`${styles.skillCard} ${styles.rightAlign}`}
                      variants={cardVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-100px" }}
                      data-hover-target
                    >
                      <h3 className={styles.categoryTitle}>{data.category}</h3>
                      <div className={styles.skillsList}>
                        {data.items.map((skill, sIdx) => (
                          <span key={sIdx} className={styles.skillBadge}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
