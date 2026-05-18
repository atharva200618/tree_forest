"use client";

import { motion } from "framer-motion";
import { growthStages } from "@/lib/mock-data";

export function TreeGrowthShowcase() {
  return (
    <section id="growth" className="px-6 py-24 bg-bg-midnight/30">
      <motion.div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-accent-moss">
            Growth timeline
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-4xl font-light text-accent-warm sm:text-5xl">
            Watch forests come alive
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-accent-glow/50 via-accent-moss/30 to-transparent sm:left-1/2 sm:-translate-x-px" />

          {growthStages.map((stage, i) => (
            <motion.div
              key={stage.label}
              className={`relative mb-12 flex flex-col gap-6 sm:mb-16 sm:flex-row sm:items-center ${
                i % 2 === 1 ? "sm:flex-row-reverse" : ""
              }`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <div className="flex-1 sm:text-right sm:even:text-left">
                <div
                  className={`pl-10 sm:pl-0 ${i % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:pl-12 sm:text-left"}`}
                >
                  <span className="text-xs font-medium uppercase tracking-widest text-accent-glow">
                    {stage.label}
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-cormorant)] text-2xl text-accent-warm">
                    {stage.period}
                  </h3>
                  <p className="mt-2 text-sm text-accent-warm/60">
                    {stage.description}
                  </p>
                </div>
              </div>

              <div className="absolute left-4 flex h-3 w-3 -translate-x-1/2 items-center justify-center sm:left-1/2">
                <motion.span
                  className="h-3 w-3 rounded-full bg-accent-glow shadow-[0_0_20px_rgba(126,231,135,0.5)]"
                  whileInView={{ scale: [0, 1.2, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                />
              </div>

              <div className="flex-1 pl-10 sm:pl-0">
                <div
                  className={`glass-card flex h-32 items-center justify-center rounded-2xl ${
                    i % 2 === 0 ? "sm:ml-12" : "sm:mr-12"
                  }`}
                >
                  <span className="text-4xl opacity-60">
                    {["🌱", "🪴", "🌿", "🌳"][i]}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
