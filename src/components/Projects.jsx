import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Globe } from 'lucide-react';
import { content } from '../data/content';
import PitchBrackets from './motifs/PitchBrackets';
import SectionWrapper from './SectionWrapper';
import styles from './Projects.module.css';

export default function Projects() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  // Heading entrance with skew
  const headingVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30, skewY: shouldReduceMotion ? 0 : 2 },
    visible: { opacity: 1, y: 0, skewY: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 35, x: shouldReduceMotion ? 0 : 15, scale: shouldReduceMotion ? 1 : 0.95 },
    visible: { opacity: 1, y: 0, x: 0, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
    hover: { scale: 1.02, transition: { duration: 0.3, ease: 'easeOut' } },
    tap: { scale: 0.98 }
  };

  const tagsContainerVariants = {
    hover: { transition: { staggerChildren: 0.05 } }
  };

  const tagVariants = {
    hover: { y: [0, -4, 0], transition: { duration: 0.3, ease: 'easeInOut' } }
  };

  return (
    <SectionWrapper
      id="projects"
      sectionIndex="04"
      motif={<PitchBrackets />}
      className={`${styles.projectsSection} section`}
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
          <span className="section-label">§04 — (0, 4) CODE REPOSITORIES</span>
          <h2 className="section-title">Projects &amp; Deployments</h2>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {content.projects.map((project, index) => {
            const indexStr = String(index + 1).padStart(2, '0');

            return (
              <motion.div
                key={project.id}
                className={styles.projectCard}
                variants={cardVariants}
                whileHover={shouldReduceMotion ? "none" : "hover"}
                whileTap={shouldReduceMotion ? "none" : "tap"}
                layoutId={`project-card-${project.id}`}
                onClick={() => navigate(`/projects/${project.id}`)}
                data-cursor-label="VIEW"
                data-hover-target
              >
                <div className={styles.cardHeader}>
                  <span className={styles.indexLabel}>[{indexStr}]</span>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <div className={styles.cardSubtitle}>{project.subtitle}</div>
                  <p className={styles.cardShort}>{project.short}</p>
                </div>

                <div className={styles.cardFooter}>
                  <motion.div className={styles.tagContainer} variants={tagsContainerVariants}>
                    {project.tags.slice(0, 4).map((tag, tIdx) => (
                      <motion.span key={tIdx} className={styles.tag} variants={tagVariants}>{tag}</motion.span>
                    ))}
                    {project.tags.length > 4 && (
                      <motion.span className={styles.tag} variants={tagVariants}>+{project.tags.length - 4}</motion.span>
                    )}
                  </motion.div>

                  <div className={styles.actionRow}>
                    {project.live ? (
                      <span className={styles.liveTag}>
                        <Globe size={10} /> Live System
                      </span>
                    ) : (
                      <span />
                    )}

                    <motion.button 
                      className={styles.openBtn}
                      variants={{ hover: { color: "var(--terracotta)" } }}
                    >
                      Details <motion.span variants={{ hover: { x: 3 } }}><ArrowRight size={12} /></motion.span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
