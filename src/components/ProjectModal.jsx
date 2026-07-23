import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { GithubIcon } from './motifs/CustomIcons';
import { content } from '../data/content';
import AnimatedCounter from './AnimatedCounter';
import styles from './ProjectModal.module.css';

export default function ProjectModal() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const project = content.projects.find((p) => p.id === projectId);

  // Sync route param with open state
  useEffect(() => {
    if (project) {
      setIsOpen(true);
      // Reset expansion when changing projects
      setIsExpanded(false);
    } else {
      setIsOpen(false);
    }
  }, [project, projectId]);

  // Handle closing by navigating back to home route
  const handleClose = () => {
    setIsOpen(false);
    // Wait for exit animation before updating URL
    setTimeout(() => {
      navigate('/');
    }, 300);
  };

  // Keyboard listener for Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent scroll on body when modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={handleClose}
        >
          <motion.div
            className={styles.modal}
            layoutId={`project-card-${project.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.97 }}
            transition={{
              layout: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: 0.25 },
            }}
            onClick={(e) => e.stopPropagation()}
            tabIndex={-1}
          >
            {/* Close Button */}
            <button
              className={styles.closeBtn}
              onClick={handleClose}
              aria-label="Close Modal"
              data-cursor-label="CLOSE"
            >
              <X size={18} />
            </button>

            {/* Modal Header */}
            <motion.div
              className={styles.header}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              <span className={styles.coords}>sys_log // details</span>
              <h2 className={styles.title}>{project.title}</h2>
              <div className={styles.subtitle}>{project.subtitle}</div>
            </motion.div>

            {/* Full Tag List */}
            <motion.div
              className={styles.tagContainer}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {project.tags.map((tag, idx) => (
                <span key={idx} className={styles.tag}>{tag}</span>
              ))}
            </motion.div>

            {/* Paraphrased Project Description */}
            <motion.p
              className={styles.shortSummary}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
            >
              {project.short}
            </motion.p>

            {/* Action Buttons Row */}
            <div className={styles.btnRow}>
              {/* GitHub Button */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.githubBtn}
                data-cursor-label="EXTERNAL"
              >
                <GithubIcon size={14} /> View on GitHub
              </a>

              {/* Conditional Live Demo Button */}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.demoBtn}
                  data-cursor-label="LIVE"
                >
                  <ExternalLink size={14} /> Live Demo
                </a>
              )}

              {/* Accordion Expand Button */}
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className={styles.expandBtn}
                data-cursor-label={isExpanded ? "COLLAPSE" : "MORE"}
              >
                {isExpanded ? (
                  <>Collapse Info <ChevronUp size={14} /></>
                ) : (
                  <>Learn More <ChevronDown size={14} /></>
                )}
              </button>
            </div>

            {/* Accordion Collapsible Panel */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  className={styles.accordion}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <h4 className={styles.accordionHeading}>readme_summary</h4>
                  <p className={styles.longText}>
                    {
                      project.long.split(/(5,617|0\.998|92\.4%|100\+|50\+)/g).map((part, i) => {
                        if (part === '5,617') return <AnimatedCounter key={i} target={5617} className={styles.highlightNum} />;
                        if (part === '0.998') return <AnimatedCounter key={i} target={0.998} decimals={3} className={styles.highlightNum} />;
                        if (part === '92.4%') return <AnimatedCounter key={i} target={92.4} decimals={1} suffix="%" className={styles.highlightNum} />;
                        if (part === '100+') return <AnimatedCounter key={i} target={100} suffix="+" className={styles.highlightNum} />;
                        if (part === '50+') return <AnimatedCounter key={i} target={50} suffix="+" className={styles.highlightNum} />;
                        return part;
                      })
                    }
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
