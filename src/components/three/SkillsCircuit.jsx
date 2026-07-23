import React, { useRef, useState, useEffect, useMemo } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { content } from '../../data/content';
import styles from '../Skills.module.css';

const colors = [
  'var(--pine)',
  'var(--terracotta)',
  'var(--chalk-blue)',
  '#C9962E', // Podium Gold
  '#3F8C74', // Lighter pine / alt
];

// Helper to generate a winding S-curve path
function generateCircuitPath(width, height, numCurves) {
  const cx = width / 2;
  const padding = Math.min(width * 0.15, 120);
  const rightX = width - padding;
  const leftX = padding;
  
  const startY = 100;
  const endY = height - 100;
  const stepY = (endY - startY) / numCurves;
  
  let d = `M ${cx} ${startY} `;
  let currentX = cx;
  
  for (let i = 0; i < numCurves; i++) {
    const sY = startY + i * stepY;
    const eY = sY + stepY;
    const targetX = i === numCurves - 1 ? cx : (i % 2 === 0 ? rightX : leftX);
    
    // Smooth cubic bezier
    const ctrlY1 = sY + stepY * 0.5;
    const ctrlY2 = eY - stepY * 0.5;
    d += `C ${currentX} ${ctrlY1}, ${targetX} ${ctrlY2}, ${targetX} ${eY} `;
    currentX = targetX;
  }
  return d;
}

function Checkpoint({ skill, markerDistance, isDimmed, onHover, onLeave, shouldReduceMotion }) {
  // Reveal when the marker reaches this point
  const scale = useTransform(markerDistance, [skill.distance - 50, skill.distance + 20], [0, 1], { clamp: true });
  const opacity = useTransform(markerDistance, [skill.distance - 50, skill.distance + 20], [0, 1], { clamp: true });

  const [isHovered, setIsHovered] = useState(false);

  const handleEnter = () => {
    setIsHovered(true);
    onHover(skill.cIdx);
  };
  
  const handleLeave = () => {
    setIsHovered(false);
    onLeave();
  };

  const labelOffset = skill.isRight ? 24 : -24;
  const isLarge = skill.isFirstInCategory;

  return (
    <motion.g 
      style={{ scale: shouldReduceMotion ? 1 : scale, opacity: shouldReduceMotion ? 1 : opacity, x: skill.x, y: skill.y }}
      animate={{
        opacity: isDimmed ? 0.2 : 1,
        scale: isHovered ? 1.15 : (isDimmed ? 0.9 : 1)
      }}
      transition={{ duration: 0.3 }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{ cursor: 'pointer' }}
    >
      {/* Target area for easier hovering */}
      <circle r="20" fill="transparent" />

      {/* Main dot */}
      <circle 
        r={isLarge ? "8" : "5"} 
        fill={skill.color} 
        stroke="var(--bg-base)"
        strokeWidth="3"
      />
      
      {/* Outer glow/ring on hover */}
      {isHovered && (
        <motion.circle 
          r={isLarge ? "16" : "12"} 
          fill="none" 
          stroke={skill.color} 
          strokeWidth="1.5"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.5, scale: 1 }}
        />
      )}

      {/* Pill Background */}
      <rect
        x={skill.isRight ? labelOffset : labelOffset - skill.labelWidth - 32}
        y={-20}
        width={skill.labelWidth + 32}
        height="40"
        rx="20"
        fill="var(--bg-alt)"
        stroke={isHovered ? skill.color : "var(--line-light)"}
        strokeWidth={isHovered ? 2 : 1}
        opacity="0.95"
      />

      {/* Label */}
      <text
        x={skill.isRight ? labelOffset + 16 : labelOffset - 16}
        y={5}
        textAnchor={skill.isRight ? "start" : "end"}
        fill={isHovered ? "var(--ink-base)" : "var(--ink-soft)"}
        fontSize={isLarge ? "16px" : "14px"}
        fontWeight={isLarge ? "600" : "400"}
        fontFamily="var(--font-mono)"
        style={{ pointerEvents: 'none', transition: 'fill 0.3s' }}
      >
        {skill.label}
      </text>
    </motion.g>
  );
}

function SectorPath({ sector, markerDistance, totalLength, isHighlighted }) {
  const dashArray = useTransform(markerDistance, (dist) => {
    if (totalLength === 0) return `0 10000`;
    const drawn = Math.max(0, Math.min(dist - sector.startDist, sector.length));
    return `${drawn} ${totalLength}`;
  });

  return (
    <motion.path
      d={sector.pathD}
      stroke={sector.color}
      strokeWidth={isHighlighted ? "4" : "2"}
      fill="none"
      strokeDasharray={dashArray}
      strokeDashoffset={-sector.startDist}
      animate={{ strokeWidth: isHighlighted ? 5 : 2.5 }}
      transition={{ duration: 0.3 }}
    />
  );
}

export default function SkillsCircuit({ isMobile }) {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  
  const [totalLength, setTotalLength] = useState(0);
  const [nodes, setNodes] = useState([]);
  const [sectors, setSectors] = useState([]);
  const [hoveredCat, setHoveredCat] = useState(null);

  const viewBoxWidth = isMobile ? 600 : 1200;
  const viewBoxHeight = 3200; // Tall scrollable section
  const numCurves = isMobile ? 8 : 5;

  const pathD = useMemo(() => generateCircuitPath(viewBoxWidth, viewBoxHeight, numCurves), [viewBoxWidth, viewBoxHeight, numCurves]);

  // Extract skills flat list
  const allSkills = useMemo(() => {
    const list = [];
    const cats = Object.values(content.skills);
    cats.forEach((cat, cIdx) => {
      cat.items.forEach((item, sIdx) => {
        list.push({
          id: `skill-${cIdx}-${sIdx}`,
          catLabel: cat.category,
          label: item,
          cIdx,
          isFirstInCategory: sIdx === 0,
          color: colors[cIdx % colors.length],
          labelWidth: typeof document !== 'undefined' ? (item.length * 9) : 100 // Approximation, fine for 1D path
        });
      });
    });
    return list;
  }, []);

  // Compute Layout on mount/resize
  useEffect(() => {
    if (!pathRef.current) return;
    const len = pathRef.current.getTotalLength();
    setTotalLength(len);

    const totalItems = allSkills.length;
    // Leave some buffer at start and end
    const usableLength = len * 0.85; 
    const startOffset = len * 0.075;
    const spacing = usableLength / Math.max(1, totalItems - 1);

    const computedNodes = allSkills.map((skill, index) => {
      const distance = startOffset + spacing * index;
      const point = pathRef.current.getPointAtLength(distance);
      
      return {
        ...skill,
        distance,
        x: point.x,
        y: point.y,
        isRight: index % 2 === 0
      };
    });
    setNodes(computedNodes);

    // Build sectors for the path segments
    const newSectors = [];
    let currentCat = -1;
    let sectorStart = 0;
    
    computedNodes.forEach((node, idx) => {
      if (node.cIdx !== currentCat) {
        if (currentCat !== -1) {
          // Close previous sector midway to this node
          const prevNode = computedNodes[idx - 1];
          const midpoint = prevNode.distance + (node.distance - prevNode.distance) / 2;
          newSectors.push({
            cIdx: currentCat,
            label: prevNode.catLabel,
            startDist: sectorStart,
            endDist: midpoint,
            length: midpoint - sectorStart,
            color: prevNode.color,
            pathD
          });
          sectorStart = midpoint;
        } else {
          sectorStart = 0; // First sector starts at 0
        }
        currentCat = node.cIdx;
      }
      
      // Close final sector
      if (idx === computedNodes.length - 1) {
        newSectors.push({
          cIdx: currentCat,
          label: node.catLabel,
          startDist: sectorStart,
          endDist: len,
          length: len - sectorStart,
          color: node.color,
          pathD
        });
      }
    });
    
    setSectors(newSectors);
  }, [pathD, allSkills, viewBoxWidth]);

  // Scroll Animations
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 30%"]
  });

  const markerDistance = useTransform(scrollYProgress, (p) => p * totalLength);
  
  const markerX = useMotionValue(viewBoxWidth / 2);
  const markerY = useMotionValue(100);
  
  useMotionValueEvent(markerDistance, "change", (latest) => {
    if (pathRef.current && latest > 0) {
      const pt = pathRef.current.getPointAtLength(Math.min(latest, totalLength));
      markerX.set(pt.x);
      markerY.set(pt.y);
    }
  });

  return (
    <div ref={containerRef} style={{ width: '100%', height: `${viewBoxHeight}px`, position: 'relative' }}>
      <svg
        viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
        style={{ width: '100%', height: '100%', display: 'block', overflow: 'visible' }}
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Invisible Master Path for measurement */}
        <path ref={pathRef} d={pathD} fill="none" stroke="none" />

        {/* Faint Background Track */}
        <path 
          d={pathD} 
          fill="none" 
          stroke="var(--line-light)" 
          strokeWidth="1" 
          strokeDasharray="4 8"
          opacity="0.3"
        />

        {/* Animated Sector Paths */}
        {sectors.map((sector) => (
          <SectorPath 
            key={sector.cIdx} 
            sector={sector} 
            markerDistance={shouldReduceMotion ? useMotionValue(totalLength) : markerDistance} 
            totalLength={totalLength}
            isHighlighted={hoveredCat === sector.cIdx}
          />
        ))}

        {/* Sector Labels */}
        {sectors.map((sector) => {
          if (!pathRef.current) return null;
          const labelDist = sector.startDist + 20;
          if (labelDist > totalLength) return null;
          const pt = pathRef.current.getPointAtLength(labelDist);
          
          return (
            <motion.g 
              key={`label-${sector.cIdx}`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-10%" }}
            >
              <rect 
                x={pt.x + 15} 
                y={pt.y - 12} 
                width="80" 
                height="24" 
                rx="4" 
                fill="var(--bg-alt)" 
                stroke="var(--line-light)"
              />
              <text
                x={pt.x + 25}
                y={pt.y + 4}
                fill="var(--ink-soft)"
                fontSize="11px"
                fontFamily="var(--font-mono)"
                letterSpacing="0.1em"
              >
                SECTOR {String(sector.cIdx + 1).padStart(2, '0')}
              </text>
            </motion.g>
          );
        })}

        {/* Leading Marker (The "Car") */}
        {!shouldReduceMotion && totalLength > 0 && (
          <motion.g style={{ x: markerX, y: markerY }}>
            <circle r="6" fill="var(--ink-base)" />
            <circle r="12" fill="none" stroke="var(--ink-base)" strokeWidth="1" opacity="0.5" />
          </motion.g>
        )}

        {/* Checkpoints */}
        {nodes.map((skill) => (
          <Checkpoint 
            key={skill.id} 
            skill={skill} 
            markerDistance={shouldReduceMotion ? useMotionValue(totalLength) : markerDistance}
            isDimmed={hoveredCat !== null && hoveredCat !== skill.cIdx}
            onHover={setHoveredCat}
            onLeave={() => setHoveredCat(null)}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </svg>
    </div>
  );
}
