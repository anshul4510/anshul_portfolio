import React from 'react';
import { motion } from 'framer-motion';
import styles from './CircuitTrace.module.css';

export default function CircuitTrace() {
  return (
    <div className={styles.traceContainer} aria-hidden="true">
      <svg 
        className={styles.traceSvg} 
        width="100%" 
        height="100%" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="circuitPattern" width="200" height="200" patternUnits="userSpaceOnUse">
            <motion.path
              d="M 20 20 L 20 80 L 60 120 L 180 120 M 100 0 L 100 40 L 140 80 L 200 80 M 0 160 L 40 160 L 80 200"
              className={styles.tracePath}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.2 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
            <circle cx="20" cy="20" r="3" className={styles.traceNode} />
            <circle cx="180" cy="120" r="3" className={styles.traceNode} />
            <circle cx="100" cy="0" r="3" className={styles.traceNode} />
            <circle cx="200" cy="80" r="3" className={styles.traceNode} />
            <circle cx="0" cy="160" r="3" className={styles.traceNode} />
            <circle cx="80" cy="200" r="3" className={styles.traceNode} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#circuitPattern)" />
      </svg>
    </div>
  );
}
