import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { GithubIcon } from './motifs/CustomIcons';
import { content } from '../data/content';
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
    // Wait a brief moment for exit animation before updating URL
    setTimeout(() => {
      navigate('/');
    }, 150);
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
          onClick={handleClose}
        >
          <motion.div
            className={styles.modal}
            initial={{ scale: shouldReduceMotion ? 1 : 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: shouldReduceMotion ? 1 : 0.95, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()} // Prevent close on modal content click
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
            <div className={styles.header}>
              <span className={styles.coords}>sys_log // details</span>
              <h2 className={styles.title}>{project.title}</h2>
              <div className={styles.subtitle}>{project.subtitle}</div>
            </div>

            {/* Full Tag List */}
            <div className={styles.tagContainer}>
              {project.tags.map((tag, idx) => (
                <span key={idx} className={styles.tag}>{tag}</span>
              ))}
            </div>

            {/* Paraphrased Project Description */}
            <p className={styles.shortSummary}>
              {project.short}
            </p>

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
                    {project.long}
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
