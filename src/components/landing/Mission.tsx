"use client";

import { motion } from "framer-motion";

export function Mission() {
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <motion.p
          className="mb-4 text-xs uppercase tracking-[0.3em] text-accent-moss"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Our mission
        </motion.p>
        <motion.h2
          className="font-[family-name:var(--font-cormorant)] text-4xl font-light leading-tight text-accent-warm sm:text-5xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          People don&apos;t just visit the website.
          <br />
          <span className="text-gradient-glow">They become part of the forest.</span>
        </motion.h2>
        <motion.p
          className="mt-6 text-lg leading-relaxed text-accent-warm/60"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          Every story, every sapling, every growth update weaves into a living
          tapestry — dark cinematic, community-driven, and unmistakably alive.
        </motion.p>
      </div>
    </section>
  );
}
