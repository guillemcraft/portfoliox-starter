"use client";

import { motion } from "framer-motion";

const orbs = [
  {
    x: "20%",
    y: "25%",
    size: 340,
    blur: 80,
    opacity: 0.15,
    drift: { x: [0, 50, -30, 20, 0], y: [0, -40, 25, -15, 0], scale: [1, 1.15, 0.9, 1.05, 1] },
    duration: 20,
  },
  {
    x: "72%",
    y: "18%",
    size: 260,
    blur: 100,
    opacity: 0.12,
    drift: { x: [0, -40, 60, -20, 0], y: [0, 50, -25, 35, 0], scale: [1, 0.85, 1.1, 0.95, 1] },
    duration: 26,
  },
  {
    x: "50%",
    y: "60%",
    size: 300,
    blur: 90,
    opacity: 0.1,
    drift: { x: [0, 70, -40, 30, 0], y: [0, -25, 50, -35, 0], scale: [1, 1.1, 0.88, 1.05, 1] },
    duration: 24,
  },
  {
    x: "12%",
    y: "72%",
    size: 200,
    blur: 70,
    opacity: 0.1,
    drift: { x: [0, -50, 30, -20, 0], y: [0, 35, -50, 25, 0], scale: [1, 1.18, 0.85, 1.08, 1] },
    duration: 28,
  },
  {
    x: "82%",
    y: "58%",
    size: 180,
    blur: 60,
    opacity: 0.08,
    drift: { x: [0, 30, -45, 20, 0], y: [0, -55, 20, -30, 0], scale: [1, 0.9, 1.15, 0.95, 1] },
    duration: 22,
  },
];

export default function Aurora() {
  return (
    <div className="pointer-events-none absolute inset-0">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: orb.x,
            top: orb.y,
            width: orb.size,
            height: orb.size,
            filter: `blur(${orb.blur}px)`,
            background: `rgb(var(--accent) / ${orb.opacity})`,
            translate: "-50% -50%",
          }}
          animate={orb.drift}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
