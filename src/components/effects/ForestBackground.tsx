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
            radial-gradient(ellipse 800px 400px at 50% 0%, rgba(107, 155, 127, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse 600px 600px at 0% 100%, rgba(15, 23, 42, 0.4) 0%, transparent 60%),
            radial-gradient(ellipse 600px 600px at 100% 50%, rgba(107, 155, 127, 0.05) 0%, transparent 60%),
            linear-gradient(180deg, #020617 0%, #081120 40%, #020617 100%)
          `,
        }}
      />
      <div className="absolute inset-0 animate-aurora opacity-40 pointer-events-none">
        <motion.div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(107, 155, 127, 0.1) 50%, transparent 100%)",
          }}
          animate={{ opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <div className="absolute inset-0 animate-fog opacity-20">
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1/2"
          style={{
            background:
              "linear-gradient(to top, rgba(107, 155, 127, 0.15), transparent)",
          }}
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      {Array.from({ length: 40 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-accent-glow"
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
