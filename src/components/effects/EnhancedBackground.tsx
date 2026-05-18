"use client";

import { motion } from "framer-motion";

export function EnhancedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Layered gradient backdrop */}
      <div className="absolute inset-0" style={{
        background: `
          radial-gradient(ellipse 1200px 600px at 50% -10%, rgba(107, 155, 127, 0.12) 0%, transparent 40%),
          radial-gradient(ellipse 900px 900px at 0% 100%, rgba(15, 23, 42, 0.5) 0%, transparent 60%),
          radial-gradient(ellipse 900px 900px at 100% 50%, rgba(107, 155, 127, 0.08) 0%, transparent 60%),
          linear-gradient(180deg, #020617 0%, #081120 35%, #0f172a 100%)
        `,
      }} />

      {/* Animated aurora layers */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(ellipse 800px 200px at 50% 0%, rgba(107, 155, 127, 0.1) 0%, transparent 50%)',
            'radial-gradient(ellipse 900px 300px at 50% -50px, rgba(107, 155, 127, 0.15) 0%, transparent 50%)',
            'radial-gradient(ellipse 800px 200px at 50% 0%, rgba(107, 155, 127, 0.1) 0%, transparent 50%)',
          ]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Fog layers with depth */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, rgba(107, 155, 127, ${0.08 - i * 0.02}), transparent 60%)`,
            mixBlendMode: 'screen',
          }}
          animate={{
            opacity: [0.2, 0.5, 0.2],
            y: [0, -30 * (i + 1), 0],
          }}
          transition={{
            duration: 8 + i * 3,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5,
          }}
        />
      ))}

      {/* Floating particles with depth */}
      {Array.from({ length: 60 }).map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${(i * 19) % 100}%`,
            top: `${(i * 31) % 100}%`,
            width: 1 + (i % 3),
            height: 1 + (i % 3),
            background: i % 3 === 0 ? 'rgba(107, 155, 127, 0.8)' : 'rgba(198, 216, 192, 0.4)',
          }}
          animate={{
            opacity: [0.1, 0.6, 0.1],
            y: [0, -100 - i % 200, 0],
            x: [0, (i % 2 ? 30 : -30), 0],
          }}
          transition={{
            duration: 4 + (i % 6),
            repeat: Infinity,
            delay: i * 0.15,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
