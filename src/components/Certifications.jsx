import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { content } from '../data/content';
import styles from './Certifications.module.css';

export default function Certifications() {
  const shouldReduceMotion = useReducedMotion();

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: shouldReduceMotion ? 0 : 20 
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

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section className={`${styles.certSection} section`} id="certifications">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">§05 — (0, 5) CREDENTIAL VERIFICATION</span>
          <h2 className="section-title">Certifications</h2>
        </div>

        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {content.certifications.map((cert, idx) => (
            <motion.div 
              key={idx} 
              className={styles.certCard}
              variants={cardVariants}
              data-hover-target
            >
              <div className={styles.cardHeader}>
                <span className={styles.issuerLabel}>{cert.issuer}</span>
                <h3 className={styles.title}>{cert.title}</h3>
              </div>
              <span className={styles.dateLabel}>Issued: {cert.date}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
