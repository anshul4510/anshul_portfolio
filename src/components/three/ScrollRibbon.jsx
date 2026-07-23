import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/** 3D scroll ribbon — a thin tube that draws along scroll progress */
function Ribbon({ scrollProgress }) {
  const meshRef = useRef();
  const materialRef = useRef();

  const curve = useMemo(() => {
    const points = [];
    const segments = 80;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const x = Math.sin(t * Math.PI * 3) * 0.8;
      const y = (1 - t) * 8 - 4;
      const z = Math.cos(t * Math.PI * 2) * 0.3 - 1;
      points.push(new THREE.Vector3(x, y, z));
    }
    return new THREE.CatmullRomCurve3(points);
  }, []);

  const tubeGeometry = useMemo(() => {
    return new THREE.TubeGeometry(curve, 80, 0.012, 4, false);
  }, [curve]);

  useFrame(() => {
    if (materialRef.current) {
      const sp = scrollProgress?.current ?? 0;
      materialRef.current.dashOffset = 1 - sp;
    }
  });

  return (
    <mesh ref={meshRef} geometry={tubeGeometry}>
      <meshBasicMaterial
        ref={materialRef}
        color="#1F5C4E"
        transparent
        opacity={0.3}
      />
    </mesh>
  );
}

/** Accent dots along the ribbon path at section boundaries */
function RibbonDots({ scrollProgress }) {
  const groupRef = useRef();
  const dotPositions = useMemo(() => {
    const positions = [];
    const segments = 80;
    // Place dots at each "section" (roughly 7 sections)
    for (let s = 0; s < 7; s++) {
      const t = (s + 0.5) / 7;
      const i = Math.floor(t * segments);
      const tt = i / segments;
      const x = Math.sin(tt * Math.PI * 3) * 0.8;
      const y = (1 - tt) * 8 - 4;
      const z = Math.cos(tt * Math.PI * 2) * 0.3 - 1;
      positions.push([x, y, z]);
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {dotPositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.025, 6, 6]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? '#D96B3B' : '#4A7FA6'}
            transparent
            opacity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function ScrollRibbon() {
  const containerRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const [isVisible, setIsVisible] = useState(true);

  // Track global scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgressRef.current = docHeight > 0 ? scrollTop / docHeight : 0;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver to pause
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '60px',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 5,
        opacity: 0.6,
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 2], fov: 50 }}
        dpr={[1, 1]}
        frameloop={isVisible ? 'always' : 'never'}
        style={{ pointerEvents: 'none' }}
        gl={{ alpha: true, antialias: false }}
      >
        <Ribbon scrollProgress={scrollProgressRef} />
        <RibbonDots scrollProgress={scrollProgressRef} />
      </Canvas>
    </div>
  );
}
