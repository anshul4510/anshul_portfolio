import React, { useState, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';
import styles from './LoadingSequence.module.css';

/**
 * LoadingSequence — Brief load intro where contour/graph motif "draws itself"
 * via SVG stroke animation before the hero content fades in.
 * Shown once per session (sessionStorage flag).
 * Respects prefers-reduced-motion.
 */
export default function LoadingSequence({ onComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState('drawing'); // 'drawing' | 'exiting' | 'done'

  useEffect(() => {
    let isWindowLoaded = document.readyState === 'complete';
    let isAnimationFinished = false;
    let exitTimeout = null;

    const handleWindowLoad = () => {
      isWindowLoaded = true;
      checkCompletion();
    };

    if (!isWindowLoaded) {
      window.addEventListener('load', handleWindowLoad);
    }

    const drawDuration = shouldReduceMotion ? 100 : 1200;
    const exitDelay = shouldReduceMotion ? 50 : 450;

    const animTimer = setTimeout(() => {
      isAnimationFinished = true;
      checkCompletion();
    }, drawDuration);

    function checkCompletion() {
      if (isWindowLoaded && isAnimationFinished) {
        setPhase('exiting');
        exitTimeout = setTimeout(() => {
          setPhase('done');
          onComplete?.();
        }, exitDelay);
      }
    }

    return () => {
      window.removeEventListener('load', handleWindowLoad);
      clearTimeout(animTimer);
      if (exitTimeout) clearTimeout(exitTimeout);
    };
  }, [onComplete, shouldReduceMotion]);

  if (phase === 'done') return null;

  return (
    <div
      className={`${styles.loadingOverlay} ${phase === 'exiting' ? styles.loadingExit : ''}`}
      aria-hidden="true"
    >
      <svg
        className={styles.loadingSvg}
        viewBox="0 0 550 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Contour-like lines that draw in */}
        <path
          className={styles.loadingPath}
          d="M-50,300 C150,220 350,380 550,280"
        />
        <path
          className={styles.loadingPathAlt}
          d="M-50,220 C120,160 300,320 550,200"
        />
        <path
          className={styles.loadingPath}
          d="M-50,140 C100,100 250,240 550,120"
        />
        <path
          className={styles.loadingPathAccent}
          d="M-50,60 C80,40 200,160 550,50"
        />

        {/* Fibonacci spiral excerpt */}
        <path
          className={styles.loadingPathAlt}
          d="M 275,200 A 15,15 0 0,1 290,200 A 15,15 0 0,1 290,185 A 30,30 0 0,1 260,185 A 45,45 0 0,1 260,230 A 75,75 0 0,1 335,230"
        />

        {/* Grid crosshairs */}
        <path
          className={styles.loadingPathAccent}
          d="M 275,170 L 275,230 M 245,200 L 305,200"
        />
      </svg>

      <span className={styles.loadingLabel}>Initializing System</span>
    </div>
  );
}
