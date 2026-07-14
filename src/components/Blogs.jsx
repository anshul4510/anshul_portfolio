import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { content } from '../data/content';
import styles from './Blogs.module.css';

export default function Blogs() {
  const shouldReduceMotion = useReducedMotion();

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: shouldReduceMotion ? 0 : 25 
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
        staggerChildren: 0.15
      }
    }
  };

  return (
    <section className={`${styles.blogsSection} section`} id="blogs">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">§06 — (0, 6) KNOWLEDGE SHARING</span>
          <h2 className="section-title">Blogs &amp; Publications</h2>
        </div>

        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {content.blogs.map((blog) => (
            <motion.div 
              key={blog.id} 
              className={styles.blogCard}
              variants={cardVariants}
              onClick={() => window.open(blog.link, '_blank', 'noopener,noreferrer')}
              data-cursor-label="READ"
              data-hover-target
            >
              <div className={styles.cardHeader}>
                <span className={styles.dateLabel}>{blog.date}</span>
                <div className={styles.tagRow}>
                  {blog.tags.slice(0, 2).map((tag, tIdx) => (
                    <span key={tIdx} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.title}>{blog.title}</h3>
                <p className={styles.snippet}>{blog.snippet}</p>
              </div>

              <div className={styles.cardFooter}>
                <span className={styles.readLink}>
                  Read on LinkedIn <ExternalLink size={12} style={{ marginLeft: '4px' }} />
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
