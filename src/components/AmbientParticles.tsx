"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* ═══════════════════════════════════════════════════════
   🌟 AmbientParticles — Efecto de partículas flotantes
   Puntos de luz que flotan verticalmente como ambiente
   ═══════════════════════════════════════════════════════ */

interface Particle {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
  opacity: number;
}

const ACCENT_COLORS = [
  "rgba(192, 132, 252, 0.6)", // violeta
  "rgba(34, 211, 238, 0.6)",  // cyan
  "rgba(244, 114, 182, 0.6)", // magenta
  "rgba(255, 255, 255, 0.4)", // blanco
];

export default function AmbientParticles({ count = 30 }: { count?: number }) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generated: Particle[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 10,
      color: ACCENT_COLORS[Math.floor(Math.random() * ACCENT_COLORS.length)],
      opacity: Math.random() * 0.5 + 0.2,
    }));
    setParticles(generated);
  }, [count]);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 z-[5] pointer-events-none overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
