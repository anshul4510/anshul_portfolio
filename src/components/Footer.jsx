import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, Check, Copy } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { GithubIcon, LinkedinIcon } from './motifs/CustomIcons';
import { content } from '../data/content';
import styles from './Footer.module.css';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, margin: "-100px" });
  const shouldReduceMotion = useReducedMotion();

  // Trigger design system easter egg in the console
  useEffect(() => {
    console.log(
      "%cSUMMIT LINE // Design System Initialized\n" +
      "-----------------------------------------\n" +
      "Codename: SUMMIT LINE\n" +
      "Geographic Center: [23.02° N, 72.57° E] (Ahmedabad, IN)\n" +
      "Visual Motifs: Topo Contours, Pitch Crease, Circuit Traces, F1 Lap Progress, Fibonacci Spiral\n" +
      "Status: Production Ready",
      "color: #1f5c4e; font-weight: bold; font-family: monospace; font-size: 11px;"
    );
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(content.person.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className={styles.footer} id="connect" ref={footerRef}>
      {/* Choreographed Closing Motif: Topo Contour resolving */}
      <div className={styles.closingMotifContainer}>
        <svg viewBox="0 0 800 200" preserveAspectRatio="none" className={styles.closingMotifSvg}>
          <motion.path 
            d="M -100 150 Q 200 180 400 120 T 900 150" 
            fill="none" 
            stroke="var(--chalk-blue)" 
            strokeWidth="1" 
            strokeOpacity="0.3"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView && !shouldReduceMotion ? { pathLength: 1, opacity: 1 } : { opacity: 1, pathLength: 1 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.path 
            d="M -100 160 Q 250 190 450 140 T 900 160" 
            fill="none" 
            stroke="var(--pine)" 
            strokeWidth="1" 
            strokeOpacity="0.2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView && !shouldReduceMotion ? { pathLength: 1, opacity: 1 } : { opacity: 1, pathLength: 1 }}
            transition={{ duration: 2.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.path 
            d="M -100 170 Q 300 200 500 160 T 900 170" 
            fill="none" 
            stroke="var(--terracotta)" 
            strokeWidth="1" 
            strokeOpacity="0.15"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView && !shouldReduceMotion ? { pathLength: 1, opacity: 1 } : { opacity: 1, pathLength: 1 }}
            transition={{ duration: 2.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
      </div>

      {/* Checkered flag corner pattern (bottom right) */}
      <div className={styles.checkeredCorner}>
        <svg className={styles.checkeredSvg} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="16" height="16" fill="var(--ink)" fillOpacity="0.08" />
          <rect x="16" y="16" width="16" height="16" fill="var(--ink)" fillOpacity="0.08" />
          <rect x="32" y="0" width="16" height="16" fill="var(--ink)" fillOpacity="0.08" />
          <rect x="0" y="32" width="16" height="16" fill="var(--ink)" fillOpacity="0.08" />
          <rect x="32" y="32" width="16" height="16" fill="var(--ink)" fillOpacity="0.08" />
        </svg>
      </div>

      <div className={`${styles.footerGrid} container`}>
        {/* Left Column: Let's Talk */}
        <div className={styles.connectCol}>
          <span className="section-label">§07 — (0, 7) LINK PORTAL</span>
          <h2 className={styles.title}>Let's Connect.</h2>
          <p className={styles.desc}>
            I am currently open to internship opportunities, research collaborations in AI/ML, and full-stack product building. Reach out via email, phone, GitHub, or LinkedIn.
          </p>

          <div className={styles.contactActions}>
            {/* Copy Email Card */}
            <motion.div 
              className={styles.emailCard}
              whileHover={shouldReduceMotion ? "none" : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? "none" : { scale: 0.98 }}
            >
              <Mail size={14} style={{ color: 'var(--pine)' }} />
              <span className={styles.emailText}>{content.person.email}</span>
              <button 
                className={styles.copyBtn} 
                onClick={handleCopyEmail}
                data-cursor-label={copied ? "SUCCESS" : "COPY"}
                aria-label="Copy Email Address"
              >
                {copied ? <Check size={10} /> : <Copy size={10} />}
              </button>
            </motion.div>

            {/* Phone */}
            <div className={styles.phoneLabel}>
              <Phone size={12} /> Phone: <span className={styles.phoneVal}>{content.person.phone}</span>
            </div>

            {/* Social Links */}
            <motion.a 
              href={content.person.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.socialLink}
              aria-label="GitHub Profile"
              data-cursor-label="GITHUB"
              whileHover={shouldReduceMotion ? "none" : { scale: 1.1, color: "var(--pine)" }}
              whileTap={shouldReduceMotion ? "none" : { scale: 0.9 }}
            >
              <GithubIcon size={18} />
            </motion.a>
            <motion.a 
              href={content.person.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.socialLink}
              aria-label="LinkedIn Profile"
              data-cursor-label="LINKEDIN"
              whileHover={shouldReduceMotion ? "none" : { scale: 1.1, color: "var(--pine)" }}
              whileTap={shouldReduceMotion ? "none" : { scale: 0.9 }}
            >
              <LinkedinIcon size={18} />
            </motion.a>
          </div>
        </div>

        {/* Right Column: Easter Eggs & Copyright */}
        <div className={styles.linksCol}>
          <div className={styles.credits}>
            © {new Date().getFullYear()} Anshul Patel. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
