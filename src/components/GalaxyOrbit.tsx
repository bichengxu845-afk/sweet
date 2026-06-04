import React, { useRef, useEffect, useState } from "react";
import { DramaProject } from "../types";
import { Sparkles, RefreshCw } from "lucide-react";
// @ts-ignore
import tianXiweiAvatar from "../assets/images/tian_xiwei_gucci_green_1780537997508.png";

interface GalaxyOrbitProps {
  dramaProjects: DramaProject[];
  selectedDrama: DramaProject | null;
  onSelectDrama: (drama: DramaProject) => void;
}

interface PhysicsNode {
  project: DramaProject;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  orbitRadius: number;
  orbitSpeed: number;
  isDragged: boolean;
}

export const GalaxyOrbit: React.FC<GalaxyOrbitProps> = ({
  dramaProjects,
  selectedDrama,
  onSelectDrama,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 600, height: 600 });
  const [nodes, setNodes] = useState<PhysicsNode[]>([]);
  const [coreGlow, setCoreGlow] = useState(false);
  const [scattering, setScattering] = useState(false);

  // Keep ref of nodes for high-fps update loop
  const nodesRef = useRef<PhysicsNode[]>([]);
  const dragRef = useRef<{ index: number; startX: number; startY: number } | null>(null);

  // Handle window resizing
  useEffect(() => {
    if (!containerRef.current) return;

    const updateSize = () => {
      if (containerRef.current) {
        const { clientWidth, clientHeight } = containerRef.current;
        setDimensions({
          width: clientWidth || 600,
          height: clientHeight || 600,
        });
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Initialize interactive nodes
  useEffect(() => {
    const cx = dimensions.width / 2;
    const cy = dimensions.height / 2;

    const initializedNodes: PhysicsNode[] = dramaProjects.map((project, i) => {
      // Stagger initial radii so they form concentric orbits
      const orbitRadius = 110 + i * 35;
      const angle = (i * 2 * Math.PI) / dramaProjects.length;
      // Keplerian speed approximation: further away = slower
      const orbitSpeed = (0.005 + (0.012 / (1 + i * 0.4))) * (Math.random() > 0.5 ? 1 : -1);

      return {
        project,
        x: cx + Math.cos(angle) * orbitRadius,
        y: cy + Math.sin(angle) * orbitRadius,
        vx: 0,
        vy: 0,
        angle,
        orbitRadius,
        orbitSpeed,
        isDragged: false,
      };
    });

    nodesRef.current = initializedNodes;
    setNodes([...initializedNodes]);
  }, [dramaProjects, dimensions.width, dimensions.height]);

  // Main animation frame physics tick
  useEffect(() => {
    let animationFrameId: number;
    const cx = dimensions.width / 2;
    const cy = dimensions.height / 2;

    const tick = () => {
      const currentNodes = nodesRef.current;
      if (currentNodes.length === 0) return;

      const dt = 1;

      // 1. Update angles for orbital pathing & compute gravity
      currentNodes.forEach((node) => {
        if (!node.isDragged) {
          // Increment base orbital angle (constant angular velocity)
          node.angle += node.orbitSpeed;

          // Target orbital coordinate
          const tx = cx + Math.cos(node.angle) * node.orbitRadius;
          const ty = cy + Math.sin(node.angle) * node.orbitRadius;

          // Pull strength (spring force towards the designated orbital path)
          const k = 0.05;
          const fx = (tx - node.x) * k;
          const fy = (ty - node.y) * k;

          // Introduce damping to settle
          node.vx = (node.vx + fx) * 0.85;
          node.vy = (node.vy + fy) * 0.85;

          node.x += node.vx * dt;
          node.y += node.vy * dt;
        } else {
          node.vx = 0;
          node.vy = 0;
        }
      });

      // 2. Resolve collisions between planets to prevent overlaps (Bouncing Physics)
      for (let i = 0; i < currentNodes.length; i++) {
        for (let j = i + 1; j < currentNodes.length; j++) {
          const u = currentNodes[i];
          const v = currentNodes[j];

          const dx = v.x - u.x;
          const dy = v.y - u.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const minDist = u.project.size + v.project.size + 15; // Clearance distance

          if (dist < minDist) {
            // Push direction
            const nx = dx / (dist || 1);
            const ny = dy / (dist || 1);
            const overlap = minDist - dist;

            // Push weight base on who is dragged. If neither, split 50/50
            if (u.isDragged) {
              v.x += nx * overlap;
              v.y += ny * overlap;
            } else if (v.isDragged) {
              u.x -= nx * overlap;
              u.y -= ny * overlap;
            } else {
              u.x -= nx * overlap * 0.5;
              u.y -= ny * overlap * 0.5;
              v.x += nx * overlap * 0.5;
              v.y += ny * overlap * 0.5;
            }
          }
        }

        // Keep away from central core (Tian Xiwei avatar in the middle)
        const node = currentNodes[i];
        const dcx = node.x - cx;
        const dcy = node.y - cy;
        const distToCore = Math.sqrt(dcx * dcx + dcy * dcy);
        const minCoreDist = node.project.size + 75; // Core radius is 65px, total clearance 75px

        if (distToCore < minCoreDist) {
          const nx = dcx / (distToCore || 1);
          const ny = dcy / (distToCore || 1);
          const overlap = minCoreDist - distToCore;
          if (!node.isDragged) {
            node.x += nx * overlap;
            node.y += ny * overlap;
          }
        }
      }

      // Force React re-render of SVG elements
      setNodes([...currentNodes]);
      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [dimensions]);

  // Scatter/Repel all planets with star burst force
  const handleScatter = () => {
    setScattering(true);
    setCoreGlow(true);
    const cx = dimensions.width / 2;
    const cy = dimensions.height / 2;

    nodesRef.current.forEach((node) => {
      // Calculate repulsion vector from center
      const dx = node.x - cx;
      const dy = node.y - cy;
      const length = Math.sqrt(dx * dx + dy * dy) || 1;
      const impulse = 35 + Math.random() * 25;

      // Apply huge outbound speed impulse
      node.vx = (dx / length) * impulse;
      node.vy = (dy / length) * impulse;

      // Randomize orbit angles a bit for new paths
      node.angle += (Math.random() - 0.5) * Math.PI * 0.5;
    });

    setTimeout(() => {
      setCoreGlow(false);
      setScattering(false);
    }, 1200);
  };

  // Drag listeners
  const getMousePos = (e: React.MouseEvent | React.TouchEvent | TouchEvent | MouseEvent) => {
    if (!containerRef.current) return { x: 0, y: 0 };
    const rect = containerRef.current.getBoundingClientRect();

    if ("touches" in e) {
      if (e.touches && e.touches.length > 0) {
        return {
          x: e.touches[0].clientX - rect.left,
          y: e.touches[0].clientY - rect.top,
        };
      }
    } else {
      return {
        x: (e as React.MouseEvent).clientX - rect.left,
        y: (e as React.MouseEvent).clientY - rect.top,
      };
    }
    return { x: 0, y: 0 };
  };

  const handleMouseDown = (index: number, e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    const pos = getMousePos(e);
    const node = nodesRef.current[index];

    dragRef.current = {
      index,
      startX: pos.x - node.x,
      startY: pos.y - node.y,
    };

    node.isDragged = true;

    // Trigger select immediately on press/tap
    onSelectDrama(node.project);
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent | TouchEvent) => {
      if (!dragRef.current) return;
      const pos = getMousePos(e);
      const { index, startX, startY } = dragRef.current;

      const node = nodesRef.current[index];
      if (node) {
        node.x = pos.x - startX;
        node.y = pos.y - startY;

        // Recalculate orbit angle to match current drag coordinates
        const cx = dimensions.width / 2;
        const cy = dimensions.height / 2;
        node.angle = Math.atan2(node.y - cy, node.x - cx);
      }
    };

    const handleGlobalMouseUp = () => {
      if (dragRef.current) {
        const { index } = dragRef.current;
        const node = nodesRef.current[index];
        if (node) {
          node.isDragged = false;
        }
        dragRef.current = null;
      }
    };

    window.addEventListener("mousemove", handleGlobalMouseMove);
    window.addEventListener("mouseup", handleGlobalMouseUp);
    window.addEventListener("touchmove", handleGlobalMouseMove, { passive: false });
    window.addEventListener("touchend", handleGlobalMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleGlobalMouseMove);
      window.removeEventListener("mouseup", handleGlobalMouseUp);
      window.removeEventListener("touchmove", handleGlobalMouseMove);
      window.removeEventListener("touchend", handleGlobalMouseUp);
    };
  }, [dimensions]);

  const cx = dimensions.width / 2;
  const cy = dimensions.height / 2;

  // Track time for orbiting satellites
  const [time, setTime] = useState(0);
  useEffect(() => {
    let animId: number;
    const step = () => {
      setTime((prev) => prev + 0.05);
      animId = requestAnimationFrame(step);
    };
    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div
      ref={containerRef}
      id="viz-container"
      className="relative w-full h-full rounded-3xl overflow-hidden select-none bg-radial-gradient"
      style={{
        background: "radial-gradient(circle at center, rgba(253,245,237,0.4) 0%, rgba(251,234,215,0.7) 100%)",
      }}
    >
      {/* 1. Orbit Path Dotted Circles behind the nodes */}
      <svg className="absolute inset-0 pointer-events-none z-0">
        {dramaProjects.map((_, i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={110 + i * 35}
            fill="none"
            stroke="#D4AF7F"
            strokeWidth="1"
            strokeDasharray="4 8"
            className="opacity-25"
          />
        ))}
      </svg>

      {/* 2. central core (Tian Xiwei avatar and double orbit rings) */}
      <div
        className="absolute z-20 cursor-pointer pointer-events-auto transform -translate-x-1/2 -translate-y-1/2 group"
        style={{ left: `${cx}px`, top: `${cy}px` }}
        onClick={handleScatter}
      >
        <div className="relative flex items-center justify-center">
          {/* Outermost Orbit Dust Wave on Hover */}
          <div
            className={`absolute w-44 h-44 rounded-full border border-dashed border-[#FFC0CB] opacity-40 animate-[spin_18s_linear_infinite] transition-transform duration-700 ${
              coreGlow ? "scale-125 border-solid opacity-90 border-[#D4AF7F]" : "group-hover:scale-110"
            }`}
          />

          {/* Inner orbit ring */}
          <div
            className={`absolute w-36 h-36 rounded-full border border-dashed border-[#D4AF7F] opacity-70 animate-[spin_12s_linear_infinite] transition-all duration-500 ${
              coreGlow ? "bg-[rgba(255,192,203,0.15)] rotate-45" : ""
            }`}
          />

          {/* Core Avatar Sphere with backup rendering */}
          <div
            className={`relative w-28 h-28 rounded-full border-4 ${
              coreGlow ? "border-[#FFC0CB]" : "border-[#D4AF7F]"
            } bg-white shadow-xl overflow-hidden flex flex-col items-center justify-center text-center transition-all duration-300 transform group-hover:scale-105 active:scale-95`}
            style={{
              boxShadow: coreGlow
                ? "0 0 35px rgba(255, 192, 203, 0.8), 0 0 15px rgba(212, 175, 127, 0.6)"
                : "0 10px 25px rgba(212, 175, 127, 0.25)",
            }}
          >
            {tianXiweiAvatar ? (
              <img
                src={tianXiweiAvatar}
                alt="田曦薇"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            ) : null}

            {/* Dark glass label overlay on bottom of core avatar */}
            <div className="absolute inset-x-0 bottom-0 bg-black/40 backdrop-blur-sm py-1">
              <span className="block text-[11px] font-semibold text-white tracking-widest font-sans">
                田曦薇
              </span>
              <span className="block text-[8px] text-[#FFE4E1] font-mono tracking-wider">
                TIAN XIWEI
              </span>
            </div>

            {/* Scatter Trigger Spark icon upper right corner */}
            <div className={`absolute top-1 right-2 p-1 bg-white/90 rounded-full shadow-md text-[#D4AF7F] transition-all duration-500 ${
              scattering ? "animate-spin" : ""
            }`}>
              <Sparkles className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>

      {/* SVG drawing planet systems, connected line paths, and orbiting moons */}
      <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none">
        <defs>
          {dramaProjects.map((project) => (
            <radialGradient key={project.id} id={`grad-${project.id}`}>
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor={project.color} />
              <stop offset="100%" stopColor={project.color} stopOpacity="0.8" />
            </radialGradient>
          ))}
        </defs>

        {/* Dynamic gravity connectors (subtle vector rays back to core) */}
        {nodes.map((node) => {
          const isSelected = selectedDrama?.id === node.project.id;
          return (
            <line
              key={`line-${node.project.id}`}
              x1={cx}
              y1={cy}
              x2={node.x}
              y2={node.y}
              stroke={isSelected ? "#FFC0CB" : "#D4AF7F"}
              strokeWidth={isSelected ? "1.5" : "0.5"}
              strokeDasharray={isSelected ? "none" : "2 6"}
              className="opacity-40 transition-all duration-300"
            />
          );
        })}

        {/* Planet satellites (moons) orbiting around each group center */}
        {nodes.map((node) => {
          const { project, x, y } = node;
          return (
            <g key={`satellites-group-${project.id}`}>
              {project.satellites.map((sat, sIdx) => {
                // Real-time orbit calculation for satellite around its parent planet
                const satAngle = time * sat.speed + (sIdx * Math.PI) / 2;
                const sx = x + Math.cos(satAngle) * sat.radius;
                const sy = y + Math.sin(satAngle) * sat.radius;

                return (
                  <g key={sIdx} className="opacity-80">
                    {/* Ring Path for moon */}
                    <circle
                      cx={x}
                      cy={y}
                      r={sat.radius}
                      fill="none"
                      stroke={project.borderColor}
                      strokeWidth="0.5"
                      strokeDasharray="1 5"
                      className="opacity-30"
                    />
                    {/* Moon circle */}
                    <circle
                      cx={sx}
                      cy={sy}
                      r="4"
                      fill={sat.color}
                      stroke="white"
                      strokeWidth="1"
                      className="shadow-sm"
                    />
                    {/* Moon text label */}
                    <text
                      x={sx + 7}
                      y={sy + 3}
                      fill="#2C2F4A"
                      fontSize="9px"
                      className="font-sans font-medium tracking-wide select-none opacity-60 filter drop-shadow-md"
                    >
                      {sat.name}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>

      {/* Render Planet HTML nodes as elements to leverage CSS shadows & pointer events perfectly */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        {nodes.map((node, index) => {
          const isSelected = selectedDrama?.id === node.project.id;
          const size = node.project.size;

          return (
            <div
              key={node.project.id}
              className="absolute pointer-events-auto transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-shadow"
              style={{
                left: `${node.x}px`,
                top: `${node.y}px`,
                touchAction: "none",
              }}
              onMouseDown={(e) => handleMouseDown(index, e)}
              onTouchStart={(e) => handleMouseDown(index, e)}
            >
              <div
                className={`flex flex-col items-center justify-center rounded-full text-center relative group select-none ${
                  node.isDragged ? "scale-105" : "hover:scale-105 active:scale-95"
                } transition-transform duration-150`}
                style={{
                  width: `${size * 2}px`,
                  height: `${size * 2}px`,
                  background: `radial-gradient(circle, #FFFFFF 0%, ${node.project.color} 100%)`,
                  border: `3px solid ${isSelected ? "#FF8E9E" : node.project.borderColor}`,
                  boxShadow: isSelected
                    ? `0 0 25px ${node.project.glowColor}, 0 4px 15px rgba(255, 142, 158, 0.4)`
                    : `0 6px 16px rgba(0,0,0,0.06), 0 0 8px ${node.project.glowColor}`,
                }}
              >
                {/* Sparkle halo on selection */}
                {isSelected && (
                  <div className="absolute inset-0 rounded-full border border-dashed border-[#FFC0CB] animate-[spin_8s_linear_infinite] -m-1.5" />
                )}

                {/* Drama title */}
                <span className="font-sans text-[12px] font-bold text-[#2C2F4A] tracking-wider relative px-1 truncate max-w-full">
                  {node.project.title}
                </span>

                {/* Character Name under-line bubble */}
                <div
                  className="mt-1 px-2 py-0.5 rounded-full text-[9px] font-medium tracking-wide border transition-all"
                  style={{
                    backgroundColor: "white",
                    borderColor: isSelected ? "#FF8E9E" : node.project.borderColor,
                    color: isSelected ? "#FF8E9E" : "#2C2F4A",
                  }}
                >
                  {node.project.role}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating Spark Burst Command Prompt */}
      <button
        onClick={handleScatter}
        className="absolute bottom-4 right-4 z-40 bg-white/70 backdrop-blur-md border border-[#D4AF7F]/40 hover:bg-white text-[#2C2F4A] text-xs px-3.5 py-2 rounded-full shadow-md flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95"
      >
        <RefreshCw className={`w-3.5 h-3.5 text-[#D4AF7F] ${scattering ? "animate-spin" : ""}`} />
        星域重组 / Scatter
      </button>
    </div>
  );
};
