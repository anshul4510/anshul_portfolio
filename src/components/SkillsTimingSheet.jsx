import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { content } from '../data/content';
import styles from './SkillsTimingSheet.module.css';

const colors = [
  'var(--pine)',
  'var(--terracotta)',
  'var(--chalk-blue)',
  '#C9962E', // Podium Gold
  '#3F8C74', // Lighter pine / alt
];

function CountUpStat({ count, shouldReduceMotion, inView }) {
  const [displayCount, setDisplayCount] = useState(shouldReduceMotion ? count : 0);

  useEffect(() => {
    if (shouldReduceMotion || !inView) return;
    let start = 0;
    const duration = 800; // ms
    const increment = count / (duration / 16);
    let timer = setInterval(() => {
      start += increment;
      if (start >= count) {
        setDisplayCount(count);
        clearInterval(timer);
      } else {
        setDisplayCount(Math.ceil(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [count, shouldReduceMotion, inView]);

  return <span>{String(displayCount).padStart(2, '0')} SKILLS</span>;
}

function SectorRow({ cat, color, sectorNum, shouldReduceMotion }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.06,
        delayChildren: shouldReduceMotion ? 0 : 0.2
      }
    }
  };

  const chipVariants = {
    hidden: { opacity: 0, x: shouldReduceMotion ? 0 : -20, filter: shouldReduceMotion ? 'blur(0px)' : 'blur(4px)' },
    visible: { 
      opacity: 1, 
      x: 0, 
      filter: 'blur(0px)',
      transition: { type: 'spring', stiffness: 200, damping: 20 }
    }
  };

  return (
    <motion.div 
      ref={ref}
      className={styles.sector}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={containerVariants}
    >
      <div className={styles.header}>
        <span className={styles.label}>
          SECTOR {sectorNum} — {cat.category}
        </span>
        
        <span className={styles.stat}>
          <CountUpStat count={cat.items.length} shouldReduceMotion={shouldReduceMotion} inView={inView} />
        </span>

        <motion.div 
          className={styles.line}
          style={{ backgroundColor: color }}
          initial={{ width: '0%' }}
          animate={inView ? { width: '100%' } : { width: '0%' }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />
      </div>

      <div className={styles.chips}>
        {cat.items.map((item) => (
          <motion.div
            key={item}
            className={styles.chip}
            variants={chipVariants}
            whileHover={{ 
              scale: 1.05, 
              borderColor: color,
              boxShadow: `0 4px 12px ${color}20`,
              color: 'var(--ink-base)',
              backgroundColor: 'var(--bg-base)'
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            {item}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default function SkillsTimingSheet() {
  const shouldReduceMotion = useReducedMotion();
  const cats = Object.values(content.skills);

  return (
    <div className={styles.container}>
      {cats.map((cat, cIdx) => (
        <SectorRow 
          key={cat.category}
          cat={cat}
          cIdx={cIdx}
          color={colors[cIdx % colors.length]}
          sectorNum={String(cIdx + 1).padStart(2, '0')}
          shouldReduceMotion={shouldReduceMotion}
        />
      ))}
    </div>
  );
}
