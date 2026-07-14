import React from 'react';
import styles from './GraphGrid.module.css';

export default function GraphGrid() {
  return (
    <div className={styles.gridContainer}>
      <svg className={styles.gridSvg} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Minor grid pattern (10px x 10px) */}
          <pattern id="minorGrid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="var(--chalk-blue)" strokeWidth="0.5" strokeOpacity="0.04" />
          </pattern>
          {/* Major grid pattern (50px x 50px) */}
          <pattern id="majorGrid" width="50" height="50" patternUnits="userSpaceOnUse">
            <rect width="50" height="50" fill="url(#minorGrid)" />
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="var(--chalk-blue)" strokeWidth="1" strokeOpacity="0.1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#majorGrid)" />
      </svg>
    </div>
  );
}
