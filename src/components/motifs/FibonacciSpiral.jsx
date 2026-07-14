import React from 'react';
import { motion } from 'framer-motion';
import styles from './FibonacciSpiral.module.css';

export default function FibonacciSpiral() {
  return (
    <div className={styles.spiralContainer} aria-hidden="true">
      <svg 
        className={styles.spiralSvg} 
        viewBox="0 0 550 500" 
        preserveAspectRatio="xMidYMid slice"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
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
          initial={{ pathLength: 0, opacity: 0.1 }}
          whileInView={{ pathLength: 1, opacity: 0.3 }}
          viewport={{ once: true }}
          transition={{ duration: 2.2, ease: "easeInOut", delay: 0.2 }}
        />

        {/* Axis markers & coordinate grids */}
        <g fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink-soft)" opacity="0.3">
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
      </svg>
    </div>
  );
}
