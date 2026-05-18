"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Users, HandHeart } from "lucide-react";
import { badges } from "@/lib/mock-data";
import { GlassCard } from "@/components/ui/GlassCard";

export function VolunteerMovement() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent-moss">
              Join the movement
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-4xl font-light text-accent-warm sm:text-5xl">
              Volunteer. Plant. Return.
            </h2>
            <p className="mt-4 text-accent-warm/60">
              Village drives, school plantations, and solo planters — every
              action earns XP, badges, and community rank.
            </p>
            <Link
              href="/auth/signup"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent-moss px-8 py-3.5 text-sm font-medium text-white transition:bg-accent-moss/80"
            >
              <HandHeart className="h-4 w-4" />
              Join the movement
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {badges.map((badge, i) => (
              <motion.div
                key={badge.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-5 text-center">
                  <span className="text-3xl">{badge.icon}</span>
                  <p className="mt-2 text-sm font-medium text-accent-warm">
                    {badge.name}
                  </p>
                  <p className="mt-1 text-xs text-accent-warm/50">
                    {badge.desc}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        <GlassCard className="mt-12 flex flex-col items-center gap-6 p-8 sm:flex-row sm:justify-between" >
          <div className="flex items-center gap-4">
            <Users className="h-10 w-10 text-accent-glow" />
            <div>
              <p className="text-2xl font-light text-accent-warm">
                Level 12 · Forest Builder
              </p>
              <p className="text-sm text-accent-warm/50">
                2,340 XP · 14 day streak
              </p>
            </div>
          </div>
          <div className="w-full max-w-xs">
            <div className="mb-2 flex justify-between text-xs text-accent-warm/50">
              <span>Progress to Earth Guardian</span>
              <span>78%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-bg-charcoal">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent-moss to-accent-glow"
                initial={{ width: 0 }}
                whileInView={{ width: "78%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
