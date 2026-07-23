import React, { lazy, Suspense, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { content } from '../data/content';
import SectionWrapper from './SectionWrapper';
import styles from './Hero.module.css';

// Lazy-load 3D terrain (code-split three.js bundle)
const HeroTerrain = lazy(() => import('./three/HeroTerrain'));

/** Split text into individually-animated words */
function SplitWords({ text, className, startDelay = 0, tag: Tag = 'span' }) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');
  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block', marginRight: '0.3em' }}
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 20,
            rotateX: shouldReduceMotion ? 0 : -40,
            filter: shouldReduceMotion ? 'none' : 'blur(4px)',
          }}
          animate={{
            opacity: 1,
            y: 0,
            rotateX: 0,
            filter: 'blur(0px)',
          }}
          transition={{
            duration: 0.5,
            delay: startDelay + i * 0.08,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}

/** Flat spiral SVG fallback (used when 3D is loading or unavailable) */
function FlatSpiralFallback() {
  return (
    <svg
      className={styles.spiralSvg}
      viewBox="0 0 550 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <line x1="250" y1="0" x2="250" y2="500" stroke="var(--line-faint)" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="0" y1="250" x2="550" y2="250" stroke="var(--line-faint)" strokeWidth="1" strokeDasharray="3 3" />
      <rect x="10" y="10" width="530" height="480" stroke="var(--line-faint)" strokeWidth="1" />
      <motion.path
        d="M 250,250 A 10,10 0 0,1 260,250 A 10,10 0 0,1 260,240 A 20,20 0 0,1 240,240 A 30,30 0 0,1 240,270 A 50,50 0 0,1 290,270 A 80,80 0 0,1 290,190 A 130,130 0 0,1 160,190 A 210,210 0 0,1 160,400 A 340,340 0 0,1 500,400"
        className={styles.spiralPath}
        initial={{ pathLength: 0, opacity: 0.2 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.4 }}
      />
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
      <text x="25" y="35" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink-soft)" opacity="0.3">
        F(n) = F(n-1) + F(n-2)
      </text>
      <text x="25" y="50" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink-soft)" opacity="0.3">
        lim [F(n)/F(n-1)] = 1.618 (φ)
      </text>
    </svg>
  );
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 992;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-linked parallax for the spiral/3D container
  const spiralY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 120]);
  const spiralScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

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
        behavior: 'smooth',
      });
    }
  };

  // Stagger container — delayed children
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3,
      },
    },
  };

  // Individual item entrance with skew
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 25,
      skewY: shouldReduceMotion ? 0 : 1.5,
    },
    visible: {
      opacity: 1,
      y: 0,
      skewY: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <SectionWrapper
      id="hero"
      sectionIndex={null}
      motif={null}
      vignetteTop
      vignetteBottom
      className={styles.heroSection}
    >
      <div ref={sectionRef} className="container">
        <div className={styles.heroGrid}>
          {/* Hero Left Content */}
          <motion.div
            className={styles.content}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.span
              className={styles.metaLabel}
              variants={itemVariants}
            >
              §00 — INITIATION
            </motion.span>

            {/* Split-text word-by-word entrance for the name */}
            <h1 className={styles.title}>
              <SplitWords text="ANSHUL" startDelay={0.4} />
              <br />
              <SplitWords
                text="PATEL"
                className={styles.accentText}
                startDelay={0.55}
              />
            </h1>

            <motion.p className={styles.tagline} variants={itemVariants}>
              {content.person.taglines[0]}
            </motion.p>

            <motion.div className={styles.ctaGroup} variants={itemVariants}>
              <motion.button
                onClick={() => handleScrollCue()}
                className={styles.primaryBtn}
                data-cursor-label="EXPLORE"
                whileTap={{ scale: 0.95 }}
                whileHover="hover"
                variants={{ hover: {} }} // define parent hover state
              >
                Enter System 
                <motion.span variants={{ hover: { x: 4 } }} style={{ display: 'inline-flex' }}>
                  <ArrowRight size={14} />
                </motion.span>
              </motion.button>

              <motion.a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('projects')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={styles.secondaryBtn}
                data-cursor-label="PROJECTS"
                whileTap={{ scale: 0.95 }}
                whileHover={{ backgroundColor: 'rgba(31, 92, 78, 0.05)' }}
              >
                View Works
              </motion.a>

              <motion.a
                href="/ANSHUL_PATEL_RESUME.pdf"
                download="Anshul_Patel_Resume.pdf"
                className={styles.secondaryBtn}
                data-cursor-label="DOWNLOAD"
                whileTap={{ scale: 0.95 }}
                whileHover={{ backgroundColor: 'rgba(31, 92, 78, 0.05)' }}
              >
                Download Resume
                <Download size={16} style={{ marginLeft: '6px' }} />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Hero Right: 3D Terrain (desktop) or Flat Spiral (mobile/fallback) */}
          {!isMobile && (
            <motion.div
              className={styles.spiralContainer}
              style={{ y: spiralY, scale: spiralScale }}
            >
              {!shouldReduceMotion ? (
                <Suspense fallback={<FlatSpiralFallback />}>
                  <HeroTerrain />
                </Suspense>
              ) : (
                <FlatSpiralFallback />
              )}
            </motion.div>
          )}
        </div>
      </div>

      {/* Animated Scroll Cue — pulsing line drawing */}
      <div className={styles.scrollCue} onClick={() => handleScrollCue()}>
        <motion.svg
          width="16"
          height="40"
          viewBox="0 0 16 40"
          fill="none"
          className={styles.scrollLine}
        >
          <motion.line
            x1="8"
            y1="0"
            x2="8"
            y2="28"
            stroke="var(--ink-soft)"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0.3 }}
            animate={{
              pathLength: [0, 1, 1],
              opacity: [0.3, 0.8, 0.3],
              y2: [10, 28, 28],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.path
            d="M 3 28 L 8 34 L 13 28"
            stroke="var(--terracotta)"
            strokeWidth="1"
            fill="none"
            strokeLinecap="round"
            initial={{ y: 0, opacity: 0.3 }}
            animate={{
              opacity: [0.3, 1, 1, 0.3],
              y: [0, 5, 0, 0],
            }}
            transition={{
              duration: 2.5,
              times: [0, 0.2, 0.4, 1],
              repeat: Infinity,
              ease: "circInOut",
            }}
          />
        </motion.svg>
      </div>
    </SectionWrapper>
  );
}
