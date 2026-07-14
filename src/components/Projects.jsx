import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Globe } from 'lucide-react';
import { content } from '../data/content';
import PitchBrackets from './motifs/PitchBrackets';
import styles from './Projects.module.css';

export default function Projects() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: shouldReduceMotion ? 0 : 30 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.5, 
        ease: "easeOut" 
      }
    }
  };

  return (
    <section className={`${styles.projectsSection} section`} id="projects">
      {/* Pitch Brackets ambient backdrop */}
      <PitchBrackets />
      
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">§04 — (0, 4) CODE REPOSITORIES</span>
          <h2 className="section-title">Projects &amp; Deployments</h2>
        </div>

        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {content.projects.map((project, index) => {
            const indexStr = String(index + 1).padStart(2, '0');
            
            return (
              <motion.div
                key={project.id}
                className={styles.projectCard}
                variants={cardVariants}
                onClick={() => navigate(`/projects/${project.id}`)}
                data-cursor-label="OPEN"
                data-hover-target
              >
                <div className={styles.cardHeader}>
                  <span className={styles.indexLabel}>[{indexStr}]</span>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <div className={styles.cardSubtitle}>{project.subtitle}</div>
                  <p className={styles.cardShort}>{project.short}</p>
                </div>

                <div className={styles.cardFooter}>
                  <div className={styles.tagContainer}>
                    {project.tags.slice(0, 4).map((tag, tIdx) => (
                      <span key={tIdx} className={styles.tag}>{tag}</span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className={styles.tag}>+{project.tags.length - 4}</span>
                    )}
                  </div>

                  <div className={styles.actionRow}>
                    {project.live ? (
                      <span className={styles.liveTag}>
                        <Globe size={10} /> Live System
                      </span>
                    ) : (
                      <span />
                    )}
                    
                    <button className={styles.openBtn}>
                      Details <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
