import React, { useState, useEffect } from 'react';
import { Mail, Phone, Check, Copy } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './motifs/CustomIcons';
import { content } from '../data/content';
import styles from './Footer.module.css';

export default function Footer() {
  const [copied, setCopied] = useState(false);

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
    <footer className={styles.footer} id="connect">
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
            <div className={styles.emailCard}>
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
            </div>

            {/* Phone */}
            <div className={styles.phoneLabel}>
              <Phone size={12} /> Phone: <span className={styles.phoneVal}>{content.person.phone}</span>
            </div>

            {/* Social Links */}
            <a 
              href={content.person.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.socialLink}
              aria-label="GitHub Profile"
              data-cursor-label="GITHUB"
            >
              <GithubIcon size={18} />
            </a>
            <a 
              href={content.person.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.socialLink}
              aria-label="LinkedIn Profile"
              data-cursor-label="LINKEDIN"
            >
              <LinkedinIcon size={18} />
            </a>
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
