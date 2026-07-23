import React, { useMemo, useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { content } from '../../data/content';

// Helper to measure text width
function measureTextWidth(text, font = '20px "Courier New", monospace') {
  if (typeof document === 'undefined') return text.length * 12; // Fallback for SSR
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  context.font = font;
  return context.measureText(text).width;
}

// Helper to check if two rects intersect
function rectsIntersect(r1, r2) {
  return !(
    r2.x > r1.x + r1.w ||
    r2.x + r2.w < r1.x ||
    r2.y > r1.y + r1.h ||
    r2.y + r2.h < r1.y
  );
}

export default function SkillsConstellation() {
  const shouldReduceMotion = useReducedMotion();
  const [hoveredCat, setHoveredCat] = useState(null);
  const [fontLoaded, setFontLoaded] = useState(false);
  const [dimensions, setDimensions] = useState({ w: 1600, h: 1600 });
  
  useEffect(() => {
    if (document.fonts) {
      document.fonts.ready.then(() => setFontLoaded(true));
    } else {
      setFontLoaded(true);
    }
    
    // Resize trigger just to force re-render if needed, though SVG scales natively.
    let timeout;
    const handleResize = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => setDimensions({ w: window.innerWidth, h: window.innerHeight }), 300);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeout);
    }
  }, []);

  const viewBoxWidth = 1600;
  const viewBoxHeight = 1600;
  const cx = viewBoxWidth / 2;
  const cy = viewBoxHeight / 2;

  // Build static coordinates for categories and their skills deterministically
  const { categories, skills, edges, boundingBoxes } = useMemo(() => {
    const cats = Object.values(content.skills);
    const catNodes = [];
    const skillNodes = [];
    const allEdges = [];
    const boxes = [];

    const colors = [
      'var(--pine)',
      'var(--terracotta)',
      'var(--chalk-blue)',
      '#C9962E',
      '#3F8C74',
    ];

    const catRadius = 420; // Radius of category hubs from center

    cats.forEach((cat, cIdx) => {
      const catAngle = (cIdx / cats.length) * Math.PI * 2 - Math.PI / 2;
      const catX = cx + Math.cos(catAngle) * catRadius;
      const catY = cy + Math.sin(catAngle) * catRadius;
      const color = colors[cIdx % colors.length];

      catNodes.push({
        id: `cat-${cIdx}`,
        cIdx,
        label: cat.category,
        x: catX,
        y: catY,
        color,
      });

      // Add box for category
      boxes.push({
        id: `cat-${cIdx}`,
        x: catX - 44, // Using r=44 for collision proxy
        y: catY - 44,
        w: 88,
        h: 88 + 55, // including text approx
      });

      // Ring edges
      if (cIdx > 0) {
        const prevAngle = ((cIdx - 1) / cats.length) * Math.PI * 2 - Math.PI / 2;
        allEdges.push({
          id: `edge-ring-${cIdx}`,
          x1: cx + Math.cos(prevAngle) * catRadius,
          y1: cy + Math.sin(prevAngle) * catRadius,
          x2: catX,
          y2: catY,
          color: 'var(--line-medium)',
          isRing: true,
        });
      } else {
        const prevAngle = ((cats.length - 1) / cats.length) * Math.PI * 2 - Math.PI / 2;
        allEdges.push({
          id: `edge-ring-0`,
          x1: cx + Math.cos(prevAngle) * catRadius,
          y1: cy + Math.sin(prevAngle) * catRadius,
          x2: catX,
          y2: catY,
          color: 'var(--line-medium)',
          isRing: true,
        });
      }

      // Compute exact positions for children
      const items = cat.items;
      
      let rings = [ { radius: 180, items: [] } ];
      const gapPadding = 40; // Pixels padding between items
      const maxSpread = Math.PI * 0.8; // Max 144 degrees spread per category

      // Assign items to rings
      items.forEach(label => {
        const textW = measureTextWidth(label) + 32; // 32 is padding in rect
        const itemPillWidth = textW + gapPadding;
        
        let placed = false;
        for (let ring of rings) {
          // Angular space needed for this pill on this ring
          const neededAngle = 2 * Math.asin(itemPillWidth / (2 * ring.radius));
          const totalAngleSoFar = ring.items.reduce((sum, it) => sum + it.angleNeed, 0);
          
          if (totalAngleSoFar + neededAngle <= maxSpread || ring.items.length === 0) {
            ring.items.push({ label, textW, angleNeed: neededAngle });
            placed = true;
            break;
          }
        }
        
        if (!placed) {
          // Create new outer ring
          const newRadius = rings[rings.length - 1].radius + 100;
          const neededAngle = 2 * Math.asin(itemPillWidth / (2 * newRadius));
          rings.push({ radius: newRadius, items: [{ label, textW, angleNeed: neededAngle }] });
        }
      });

      // Now place them physically
      let sIdxCounter = 0;
      rings.forEach((ring, ringIdx) => {
        const totalAngle = ring.items.reduce((sum, it) => sum + it.angleNeed, 0);
        // We center the spread on catAngle
        let currentAngle = catAngle - (totalAngle / 2);

        ring.items.forEach((item, idx) => {
          // The node's angle is the current cursor + half its own need
          const sAngle = currentAngle + item.angleNeed / 2;
          currentAngle += item.angleNeed;

          const sX = catX + Math.cos(sAngle) * ring.radius;
          const sY = catY + Math.sin(sAngle) * ring.radius;
          
          const isLeft = sX < catX;

          const bloomRadius = ring.radius + 40;
          const bloomX = catX + Math.cos(sAngle) * bloomRadius;
          const bloomY = catY + Math.sin(sAngle) * bloomRadius;

          const sIdx = sIdxCounter++;
          
          const skillId = `skill-${cIdx}-${ringIdx}-${idx}`;

          const rectW = item.textW;
          const rectH = 48;
          const rectX = isLeft ? (sX - rectW - 16) : (sX - 16);
          const rectY = sY - 24;

          boxes.push({
            id: skillId,
            x: rectX,
            y: rectY,
            w: rectW + 32, // +32 for pill edges
            h: rectH,
          });

          skillNodes.push({
            id: skillId,
            cIdx,
            label: item.label,
            x: sX,
            y: sY,
            bloomX,
            bloomY,
            sAngle,
            color,
            catX,
            catY,
            sIdx,
            isLeft,
            labelWidth: item.textW
          });
        });
      });
    });

    // Generate edges
    skillNodes.forEach((skill) => {
      const dx = skill.x - skill.catX;
      const dy = skill.y - skill.catY;
      const len = Math.sqrt(dx*dx + dy*dy);
      const px = -dy / len;
      const py = dx / len;
      
      const offset = 25 * (skill.sIdx % 2 === 0 ? 1 : -1);
      const ctrlX = skill.catX + dx * 0.5 + px * offset;
      const ctrlY = skill.catY + dy * 0.5 + py * offset;

      const bloomDx = skill.bloomX - skill.catX;
      const bloomDy = skill.bloomY - skill.catY;
      const bloomLen = Math.sqrt(bloomDx*bloomDx + bloomDy*bloomDy);
      const bloomPx = -bloomDy / bloomLen;
      const bloomPy = bloomDx / bloomLen;
      const bloomCtrlX = skill.catX + bloomDx * 0.5 + bloomPx * offset;
      const bloomCtrlY = skill.catY + bloomDy * 0.5 + bloomPy * offset;

      allEdges.push({
        id: `edge-${skill.id}`,
        cIdx: skill.cIdx,
        x1: skill.catX,
        y1: skill.catY,
        ctrlX,
        ctrlY,
        bloomCtrlX,
        bloomCtrlY,
        x2: skill.x,
        y2: skill.y,
        bloomX: skill.bloomX,
        bloomY: skill.bloomY,
        color: skill.color,
        isRing: false,
      });
    });

    return { categories: catNodes, skills: skillNodes, edges: allEdges, boundingBoxes: boxes };
  }, [cx, cy, fontLoaded, dimensions]);

  // Dev-only overlap check
  useEffect(() => {
    let overlaps = 0;
    for (let i = 0; i < boundingBoxes.length; i++) {
      for (let j = i + 1; j < boundingBoxes.length; j++) {
        if (rectsIntersect(boundingBoxes[i], boundingBoxes[j])) {
          console.warn(`OVERLAP DETECTED between ${boundingBoxes[i].id} and ${boundingBoxes[j].id}`);
          overlaps++;
        }
      }
    }
    if (overlaps === 0) {
      console.log('Zero bounding box overlaps detected. Layout deterministic.');
    }
  }, [boundingBoxes]);


  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' }}>
      <svg
        viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
        style={{ width: '100%', height: '100%', overflow: 'visible', display: 'block', pointerEvents: 'auto' }}
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Draw Edges */}
        <g>
          {edges.map((edge) => {
            const isDimmed = hoveredCat !== null && edge.cIdx !== hoveredCat;
            const isTarget = hoveredCat !== null && edge.cIdx === hoveredCat;
            
            const pathD = edge.isRing 
              ? `M ${edge.x1} ${edge.y1} L ${edge.x2} ${edge.y2}`
              : isTarget 
                ? `M ${edge.x1} ${edge.y1} Q ${edge.bloomCtrlX} ${edge.bloomCtrlY} ${edge.bloomX} ${edge.bloomY}`
                : `M ${edge.x1} ${edge.y1} Q ${edge.ctrlX} ${edge.ctrlY} ${edge.x2} ${edge.y2}`;

            return (
              <motion.path
                key={edge.id}
                d={pathD}
                stroke={edge.color}
                strokeWidth={edge.isRing ? "2.5" : "3.5"}
                strokeDasharray={edge.isRing ? "8 12" : "none"}
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: edge.isRing ? 0.25 : 0.5 }}
                viewport={{ once: true, margin: "-100px" }}
                animate={{ 
                  opacity: isDimmed ? 0.1 : (edge.isRing ? 0.25 : 0.5),
                  strokeWidth: isTarget ? 5 : (edge.isRing ? 2.5 : 3.5)
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            );
          })}
        </g>

        {/* Draw Category Hub Nodes */}
        {categories.map((cat) => {
          const isDimmed = hoveredCat !== null && cat.cIdx !== hoveredCat;
          const isHovered = hoveredCat === cat.cIdx;

          return (
            <motion.g
              key={cat.id}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: cat.cIdx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHoveredCat(cat.cIdx)}
              onMouseLeave={() => setHoveredCat(null)}
            >
              {/* Gentle breathing drift wrapper */}
              <motion.g
                animate={shouldReduceMotion || isHovered || isDimmed ? { x: 0, y: 0 } : {
                  x: [0, Math.cos(cat.cIdx) * 5, 0],
                  y: [0, Math.sin(cat.cIdx) * 5, 0]
                }}
                transition={{ duration: 5 + (cat.cIdx % 2) * 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <circle cx={cat.x} cy={cat.y} r="22" fill={cat.color} />
                <motion.circle 
                  cx={cat.x} 
                  cy={cat.y} 
                  r="44" 
                  fill={cat.color} 
                  initial={{ opacity: 0.2 }}
                  animate={{ opacity: isDimmed ? 0.05 : 0.2, scale: isHovered ? 1.25 : 1 }}
                  transition={{ duration: 0.3 }}
                />
                
                <text
                  x={cat.x}
                  y={cat.y - 55}
                  textAnchor="middle"
                  fill="var(--ink-base)"
                  fontSize="28px"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  letterSpacing="0.05em"
                  opacity={isDimmed ? 0.3 : 1}
                  style={{ textTransform: 'uppercase', textShadow: '0 2px 4px rgba(244,242,236,0.8)', transition: 'opacity 0.3s' }}
                >
                  {cat.label}
                </text>
              </motion.g>
            </motion.g>
          );
        })}

        {/* Draw Skill Leaf Nodes */}
        {skills.map((skill) => {
          const isDimmed = hoveredCat !== null && skill.cIdx !== hoveredCat;
          const isHovered = hoveredCat === skill.cIdx;
          const labelWidth = skill.labelWidth + 32; // using precalculated width

          const targetX = isHovered ? skill.bloomX : skill.x;
          const targetY = isHovered ? skill.bloomY : skill.y;

          return (
            <motion.g
              key={skill.id}
              initial={{ x: skill.catX, y: skill.catY, opacity: 0, scale: 0 }}
              whileInView={{ x: targetX, y: targetY, opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              animate={{ 
                x: targetX, 
                y: targetY, 
                opacity: isDimmed ? 0.15 : 1,
                scale: isDimmed ? 0.9 : 1
              }}
              transition={{ 
                type: 'spring', 
                stiffness: 140, 
                damping: 18,
                default: { duration: 0.8, delay: 0.3 + skill.sIdx * 0.04 }
              }}
              onMouseEnter={() => setHoveredCat(skill.cIdx)}
              onMouseLeave={() => setHoveredCat(null)}
            >
              <motion.g
                animate={shouldReduceMotion || isHovered || isDimmed ? { x: 0, y: 0 } : {
                  x: [0, Math.cos(skill.sIdx) * 3, 0],
                  y: [0, Math.sin(skill.sIdx) * 3, 0]
                }}
                transition={{ duration: 6 + (skill.sIdx % 3) * 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <circle cx={0} cy={0} r="9" fill={skill.color} opacity="0.8" />
                
                <rect
                  x={skill.isLeft ? -labelWidth - 16 : 16}
                  y={-24}
                  width={labelWidth}
                  height="48"
                  rx="8"
                  fill="var(--bg-alt)"
                  stroke="var(--line-light)"
                  strokeWidth="2"
                  opacity="0.9"
                />

                <text
                  x={skill.isLeft ? -28 : 28}
                  y={8}
                  textAnchor={skill.isLeft ? "end" : "start"}
                  fill="var(--ink-soft)"
                  fontSize="20px"
                  fontFamily="var(--font-mono)"
                >
                  {skill.label}
                </text>
              </motion.g>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}

