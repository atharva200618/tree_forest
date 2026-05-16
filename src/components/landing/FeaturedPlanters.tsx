"use client";

import { motion } from "framer-motion";
import { featuredPlanters } from "@/lib/mock-data";
import { GlassCard } from "@/components/ui/GlassCard";

export function FeaturedPlanters() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-noir-teal">
            Featured planters
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-4xl font-light text-noir-beige">
            Leaders of the living forest
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredPlanters.map((planter, i) => (
            <motion.div
              key={planter.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
            >
              <GlassCard className="relative p-6">
                <span className="absolute right-4 top-4 font-[family-name:var(--font-cormorant)] text-3xl text-noir-glow/30">
                  #{planter.rank}
                </span>
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-noir-teal/30 text-2xl font-semibold text-noir-glow">
                  {planter.avatar}
                </div>
                <h3 className="mt-4 text-xl font-medium text-noir-beige">
                  {planter.name}
                </h3>
                <p className="mt-1 text-sm text-noir-glow">{planter.badge}</p>
                <div className="mt-4 flex gap-6 text-sm text-noir-beige/55">
                  <span>{planter.treesPlanted} trees</span>
                  <span>{planter.stories} stories</span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
