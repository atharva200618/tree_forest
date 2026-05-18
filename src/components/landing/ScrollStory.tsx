"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import dynamic from "next/dynamic";

// Load the MotionValue-heavy visual only on the client — eliminates SSR/CSR mismatch.
const ScrollVisual = dynamic(
  () => import("./ScrollVisual").then((m) => m.ScrollVisual),
  { ssr: false }
);

export function ScrollStory() {
  const containerRef = useRef<HTMLElement>(null);

  return (
    <section ref={containerRef} className="relative px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left: Client-only animated visual (no SSR to avoid MotionValue mismatch) */}
          <div>
            <ScrollVisual containerRef={containerRef} />
          </div>

          {/* Right: Story text — safe to SSR, uses whileInView not MotionValues */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-[family-name:var(--font-cormorant)] text-4xl font-light text-accent-warm sm:text-5xl">
                Every scroll reveals the forest&apos;s story
              </h2>
            </motion.div>

            <motion.div
              className="space-y-4 text-accent-warm/70"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <p>
                As you journey through this ecosystem, watch the forest transform.
              </p>
              <p>
                Trees mature, ecosystems densify, and the global impact grows in
                real time.
              </p>
              <p>
                This isn&apos;t just a website — it&apos;s a living narrative of
                reforestation.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
