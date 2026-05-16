"use client";

import { motion } from "framer-motion";
import { FloatingLeaves } from "./FloatingLeaves";

export function ForestBackground() {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      aria-hidden
    >
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% 100%, rgba(31, 59, 45, 0.5) 0%, transparent 70%),
            radial-gradient(ellipse 60% 40% at 20% 80%, rgba(45, 106, 106, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse 50% 30% at 80% 60%, rgba(126, 231, 135, 0.06) 0%, transparent 50%),
            linear-gradient(180deg, #0b1020 0%, #111827 40%, #0b1020 100%)
          `,
        }}
      />
      <div className="absolute inset-0 animate-fog opacity-30">
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1/2"
          style={{
            background:
              "linear-gradient(to top, rgba(31, 59, 45, 0.4), transparent)",
          }}
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      {Array.from({ length: 40 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-noir-glow"
          style={{
            left: `${(i * 17) % 100}%`,
            top: `${(i * 23) % 100}%`,
            width: 2,
            height: 2,
          }}
          animate={{ opacity: [0.1, 0.5, 0.1] }}
          transition={{
            duration: 3 + (i % 4),
            repeat: Infinity,
            delay: i * 0.2,
          }}
        />
      ))}
      <FloatingLeaves />
    </motion.div>
  );
}
