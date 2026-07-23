import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Simplex-style noise — lightweight 2D implementation.
 * Used to generate terrain elevation.
 */
function noise2D(x, y) {
  const dot = x * 12.9898 + y * 78.233;
  const s = Math.sin(dot) * 43758.5453;
  return s - Math.floor(s);
}

function smoothNoise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sfx = fx * fx * (3 - 2 * fx);
  const sfy = fy * fy * (3 - 2 * fy);

  const n00 = noise2D(ix, iy);
  const n10 = noise2D(ix + 1, iy);
  const n01 = noise2D(ix, iy + 1);
  const n11 = noise2D(ix + 1, iy + 1);

  const nx0 = n00 * (1 - sfx) + n10 * sfx;
  const nx1 = n01 * (1 - sfx) + n11 * sfx;
  return nx0 * (1 - sfy) + nx1 * sfy;
}

function fbm(x, y, octaves = 4) {
  let value = 0;
  let amplitude = 0.5;
  let frequency = 1;
  for (let i = 0; i < octaves; i++) {
    value += amplitude * smoothNoise(x * frequency, y * frequency);
    amplitude *= 0.5;
    frequency *= 2;
  }
  return value;
}

/** Terrain wireframe mesh */
function TerrainMesh({ mouseRef }) {
  const meshRef = useRef();
  const gridSize = 40;
  const spacing = 0.15;

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const vertices = [];
    const indices = [];

    for (let iy = 0; iy <= gridSize; iy++) {
      for (let ix = 0; ix <= gridSize; ix++) {
        const x = (ix - gridSize / 2) * spacing;
        const z = (iy - gridSize / 2) * spacing;
        const elevation = fbm(ix * 0.08, iy * 0.08, 4) * 0.6 - 0.3;
        vertices.push(x, elevation, z);
      }
    }

    for (let iy = 0; iy < gridSize; iy++) {
      for (let ix = 0; ix < gridSize; ix++) {
        const a = iy * (gridSize + 1) + ix;
        const b = a + 1;
        const c = a + gridSize + 1;
        const d = c + 1;
        indices.push(a, b, c);
        indices.push(b, d, c);
      }
    }

    geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();

    // Slow auto-rotation
    meshRef.current.rotation.y = t * 0.05;

    // Gentle mouse-following tilt
    const mx = mouseRef.current?.x || 0;
    const my = mouseRef.current?.y || 0;
    meshRef.current.rotation.x = -0.4 + my * 0.08;
    meshRef.current.rotation.z = mx * 0.04;
  });

  return (
    <mesh ref={meshRef} geometry={geometry} rotation={[-0.4, 0, 0]}>
      <meshBasicMaterial
        color="#4A7FA6"
        wireframe
        transparent
        opacity={0.35}
      />
    </mesh>
  );
}

/** Contour rings at fixed elevations */
function ContourRings() {
  const groupRef = useRef();
  const rings = useMemo(() => {
    const result = [];
    const elevations = [0.08, 0.18, 0.28];
    const colors = ['#1F5C4E', '#4A7FA6', '#D96B3B'];

    elevations.forEach((elev, eIdx) => {
      const points = [];
      const segments = 60;
      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        const r = 1.2 + elev * 2;
        const x = Math.cos(angle) * r;
        const z = Math.sin(angle) * r;
        const y = elev + Math.sin(angle * 3) * 0.05;
        points.push(new THREE.Vector3(x, y, z));
      }
      result.push({
        points,
        color: colors[eIdx],
        opacity: 0.2 + eIdx * 0.08,
      });
    });
    return result;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      {rings.map((ring, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={ring.points.length}
              array={new Float32Array(ring.points.flatMap((p) => [p.x, p.y, p.z]))}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={ring.color}
            transparent
            opacity={ring.opacity}
            linewidth={1}
          />
        </line>
      ))}
    </group>
  );
}

/** Main HeroTerrain component */
export default function HeroTerrain() {
  const mouseRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  // Mouse tracking for parallax tilt
  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // IntersectionObserver to pause/resume rendering
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        minHeight: '300px',
        pointerEvents: 'none',
      }}
    >
      <Canvas
        camera={{ position: [0, 1.8, 3.2], fov: 45 }}
        dpr={[1, 1.5]}
        frameloop={isVisible ? 'always' : 'never'}
        style={{ pointerEvents: 'none' }}
        gl={{ alpha: true, antialias: true }}
      >
        <TerrainMesh mouseRef={mouseRef} />
        <ContourRings />
      </Canvas>
    </div>
  );
}
