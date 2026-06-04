import React, { useEffect, useState } from "react";

interface Petal {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  rotation: number;
  opacity: number;
}

export const BackgroundPetals: React.FC = () => {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    // Generate initial petals
    const initialPetals: Petal[] = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * -60 - 20, // Start above screen
      size: Math.random() * 16 + 12,
      duration: Math.random() * 15 + 15, // speed of falling
      delay: Math.random() * -15, // negative delay so some start immediately in midst of motion
      driftX: (Math.random() - 0.5) * 150,
      rotation: Math.random() * 360,
      opacity: Math.random() * 0.4 + 0.3,
    }));
    setPetals(initialPetals);

    // Periodically replace fallen petals or add new ones to maintain count
    const interval = setInterval(() => {
      setPetals((prev) =>
        prev.map((p) => {
          // If close to the bottom (virtually), reset it to the top
          return {
            ...p,
            top: p.top > 110 ? -20 : p.top + 0.3,
            left: p.left > 105 ? -5 : p.left < -5 ? 105 : p.left + (p.driftX / 10000),
            rotation: (p.rotation + 0.5) % 360,
          };
        })
      );
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {petals.map((petal) => (
        <svg
          key={petal.id}
          className="absolute transition-all ease-linear"
          style={{
            left: `${petal.left}%`,
            top: `${petal.top}%`,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            transform: `rotate(${petal.rotation}deg)`,
            opacity: petal.opacity,
            filter: "drop-shadow(0 2px 5px rgba(255, 192, 203, 0.15))",
          }}
          viewBox="0 0 50 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* A beautiful organic petal curve */}
          <path
            d="M25 5 C35 15, 45 25, 38 38 C30 48, 20 48, 12 38 C5 25, 15 15, 25 5 Z"
            fill="url(#petalGradient)"
          />
          <defs>
            <linearGradient id="petalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFC0CB" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#FFF0F5" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#D4AF7F" stopOpacity="0.5" />
            </linearGradient>
          </defs>
        </svg>
      ))}
    </div>
  );
};
