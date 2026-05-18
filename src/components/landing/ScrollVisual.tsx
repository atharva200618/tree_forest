"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// Pre-computed at module level — same values on SSR and CSR.
const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  ix: Math.random() * 100,
  iy: Math.random() * 100,
  ax: Math.random() * 200,
  ay: Math.random() * 200,
  duration: 3 + Math.random() * 4,
}));

/** Only the scroll-animated visual box — rendered client-side only via dynamic import. */
export function ScrollVisual({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end center"],
  });

  const treeScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 1.3]);
  const earthRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const particleOpacity = useTransform(scrollYProgress, [0, 0.8], [0.2, 0.8]);
  const statsOpacity = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);

  return (
    <>
      {/* Left: Animated visual */}
      <div className="relative h-96 overflow-hidden rounded-2xl glass-card depth-2">
        {/* Background glow */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-accent-glow/20 via-accent-moss/10 to-transparent"
          style={{ opacity: particleOpacity }}
        />

        {/* Rotating earth */}
        <motion.div
          className="absolute inset-1/4 rounded-full border-2 border-accent-glow/30"
          style={{ rotate: earthRotate }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent-moss/40 to-bg-graphite" />
        </motion.div>

        {/* Growing tree emoji */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ scale: treeScale }}
        >
          <span className="text-8xl">🌳</span>
        </motion.div>

        {/* Particles — values pre-computed, no runtime Math.random() */}
        <div className="absolute inset-0">
          {PARTICLES.map((p) => (
            <motion.div
              key={p.id}
              className="absolute h-1 w-1 rounded-full bg-accent-glow"
              initial={{ x: p.ix, y: p.iy }}
              animate={{ x: p.ax, y: p.ay }}
              transition={{ duration: p.duration, repeat: Infinity }}
              style={{ opacity: particleOpacity }}
            />
          ))}
        </div>
      </div>

      {/* Animated stats */}
      <motion.div
        className="grid grid-cols-2 gap-4 mt-8"
        style={{ opacity: statsOpacity }}
      >
        {[
          { label: "Trees Growing", value: "↑ 2.3K" },
          { label: "CO₂ Captured", value: "↑ 156T" },
          { label: "Active Planters", value: "↑ 847" },
          { label: "Global Coverage", value: "↑ 12.4%" },
        ].map((stat) => (
          <div key={stat.label} className="glass-card-sm p-4 rounded-lg">
            <p className="text-xs text-accent-moss font-semibold">{stat.label}</p>
            <p className="mt-2 text-lg font-light text-accent-glow">{stat.value}</p>
          </div>
        ))}
      </motion.div>
    </>
  );
}
