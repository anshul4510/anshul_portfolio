import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { content } from '../data/content';
import styles from './Hero.module.css';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  // Scroll to about section
  const handleScrollCue = () => {
    const el = document.getElementById('about');
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  // Stagger animation container
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  // Text slide-up animation
  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: shouldReduceMotion ? 0 : 25 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6, 
        ease: [0.16, 1, 0.3, 1] 
      }
    }
  };

  return (
    <section className={styles.heroSection} id="hero">
      <div className="container">
        <div className={styles.heroGrid}>
          {/* Hero Left Content */}
          <motion.div 
            className={styles.content}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.span className={styles.metaLabel} variants={itemVariants}>
              §00 — INITIATION
            </motion.span>
            
            <motion.h1 className={styles.title} variants={itemVariants}>
              ANSHUL <br />
              <span className={styles.accentText}>PATEL</span>
            </motion.h1>

            <motion.p className={styles.tagline} variants={itemVariants}>
              {content.person.taglines[0]}
            </motion.p>

            <motion.div className={styles.ctaGroup} variants={itemVariants}>
              <button 
                onClick={() => handleScrollCue()} 
                className={styles.primaryBtn}
                data-cursor-label="EXPLORE"
              >
                Enter System <ArrowRight size={14} />
              </button>
              
              <a 
                href="#projects" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={styles.secondaryBtn}
                data-cursor-label="PROJECTS"
              >
                View Works
              </a>
            </motion.div>
          </motion.div>

          {/* Hero Right: Mathematics Fibonacci/Golden Spiral */}
          <div className={styles.spiralContainer}>
            <svg 
              className={styles.spiralSvg} 
              viewBox="0 0 550 500" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Coordinate axis rules */}
              <line x1="250" y1="0" x2="250" y2="500" stroke="var(--line-faint)" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="250" x2="550" y2="250" stroke="var(--line-faint)" strokeWidth="1" strokeDasharray="3 3" />
              
              {/* Outer grid boundary */}
              <rect x="10" y="10" width="530" height="480" stroke="var(--line-faint)" strokeWidth="1" />

              {/* Fibonacci spiral line */}
              <motion.path
                d="M 250,250 
                   A 10,10 0 0,1 260,250 
                   A 10,10 0 0,1 260,240 
                   A 20,20 0 0,1 240,240 
                   A 30,30 0 0,1 240,270 
                   A 50,50 0 0,1 290,270 
                   A 80,80 0 0,1 290,190 
                   A 130,130 0 0,1 160,190 
                   A 210,210 0 0,1 160,400 
                   A 340,340 0 0,1 500,400"
                className={styles.spiralPath}
                initial={{ pathLength: 0, opacity: 0.2 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2.2, ease: "easeInOut", delay: 0.4 }}
              />

              {/* Axis markers & coordinate grids */}
              <g fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink-soft)" opacity="0.4">
                <text x="260" y="235">(0,0)</text>
                <circle cx="250" cy="250" r="2" fill="var(--terracotta)" />
                
                <text x="272" y="258">(1,1)</text>
                <circle cx="260" cy="250" r="2" fill="var(--pine)" />
                
                <text x="272" y="232">(1,2)</text>
                <circle cx="260" cy="240" r="2" fill="var(--pine)" />
                
                <text x="215" y="232">(2,3)</text>
                <circle cx="240" cy="240" r="2" fill="var(--pine)" />
                
                <text x="215" y="285">(3,5)</text>
                <circle cx="240" cy="270" r="2" fill="var(--pine)" />
                
                <text x="300" y="285">(5,8)</text>
                <circle cx="290" cy="270" r="2" fill="var(--pine)" />
                
                <text x="300" y="180">(8,13)</text>
                <circle cx="290" cy="190" r="2" fill="var(--pine)" />
                
                <text x="115" y="180">(13,21)</text>
                <circle cx="160" cy="190" r="2" fill="var(--pine)" />
                
                <text x="110" y="415">(21,34)</text>
                <circle cx="160" cy="400" r="2" fill="var(--pine)" />
                
                <text x="508" y="415">(34,55)</text>
                <circle cx="500" cy="400" r="2" fill="var(--terracotta)" />
              </g>

              {/* Fibonacci sequence equations */}
              <text x="25" y="35" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink-soft)" opacity="0.3">
                F(n) = F(n-1) + F(n-2)
              </text>
              <text x="25" y="50" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink-soft)" opacity="0.3">
                lim [F(n)/F(n-1)] = 1.618 (φ)
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <div className={styles.scrollCue} onClick={() => handleScrollCue()}>
        <span>SCROLL DOWN</span>
        <div className={styles.scrollMouse}>
          <motion.div 
            className={styles.scrollWheel} 
            animate={{ 
              y: [0, 8, 0],
              opacity: [1, 0.4, 1]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </div>
    </section>
  );
}
