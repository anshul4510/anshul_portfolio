import React from 'react';

/**
 * NoiseOverlay — Fixed-viewport SVG grain texture.
 * Uses feTurbulence for a subtle analog film-grain feel.
 * Blended via mix-blend-mode: overlay at very low opacity.
 */
export default function NoiseOverlay() {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 9990,
        opacity: 0.035,
        mixBlendMode: 'multiply',
      }}
      aria-hidden="true"
    >
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <filter id="noiseFilter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
    </div>
  );
}
