"use client";

import { motion } from "framer-motion";

const LEAVES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${8 + (i * 7) % 85}%`,
  delay: i * 0.7,
  duration: 14 + (i % 5) * 2,
  size: 8 + (i % 4) * 4,
}));

export function FloatingLeaves() {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      {LEAVES.map((leaf) => (
        <motion.span
          key={leaf.id}
          className="absolute rounded-full bg-accent-glow/20"
          style={{
            left: leaf.left,
            width: leaf.size,
            height: leaf.size * 1.4,
            top: "-5%",
          }}
          animate={{
            y: ["0vh", "105vh"],
            x: [0, (leaf.id % 2 === 0 ? 30 : -30), 0],
            rotate: [0, 180, 360],
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration: leaf.duration,
            repeat: Infinity,
            delay: leaf.delay,
            ease: "linear",
          }}
        />
      ))}
    </motion.div>
  );
}
