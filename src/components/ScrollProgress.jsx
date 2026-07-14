import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import styles from './ScrollProgress.module.css';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const pathRef = useRef(null);
  const [carPos, setCarPos] = useState({ x: 10, y: 20 });
  const [percent, setPercent] = useState(0);

  // Closed racetrack loop path (100x40 viewBox)
  const trackPathD = "M 10 20 C 10 5, 45 3, 50 18 C 55 33, 85 35, 90 20 C 95 5, 65 8, 55 18 C 45 28, 15 35, 10 20 Z";

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setPercent(Math.round(latest * 100));
    if (pathRef.current) {
      try {
        const totalLength = pathRef.current.getTotalLength();
        const point = pathRef.current.getPointAtLength(latest * totalLength);
        setCarPos({ x: point.x, y: point.y });
      } catch (e) {
        // Fallback if SVG measurement fails during mount
      }
    }
  });

  // Run on mount to position the car initially
  useEffect(() => {
    const timer = setTimeout(() => {
      if (pathRef.current) {
        try {
          const totalLength = pathRef.current.getTotalLength();
          const point = pathRef.current.getPointAtLength(scrollYProgress.get() * totalLength);
          setCarPos({ x: point.x, y: point.y });
        } catch (e) {}
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles.hudContainer}>
      <div className={styles.hudMeta}>
        <span className={styles.label}>LAP Progress</span>
        <span className={styles.value}>{percent}%</span>
      </div>
      
      <svg className={styles.trackSvg} viewBox="0 0 100 40">
        {/* Background circuit outline */}
        <path
          d={trackPathD}
          className={styles.trackBg}
        />
        
        {/* Active telemetry racing line */}
        <motion.path
          ref={pathRef}
          d={trackPathD}
          className={styles.trackActive}
          style={{ pathLength: scrollYProgress }}
        />

        {/* F1 Car (Telemetry Dot) */}
        <circle
          cx={carPos.x}
          cy={carPos.y}
          r="3"
          className={styles.carDot}
        />
      </svg>
    </div>
  );
}
