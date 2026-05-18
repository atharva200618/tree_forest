"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sprout } from "lucide-react";
import { EnhancedBackground } from "@/components/effects/EnhancedBackground";
import { LiveActivityCards } from "./LiveActivityCards";
import { MobileLiveActivity } from "./MobileLiveActivity";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-24">
      <EnhancedBackground />

      <motion.div
        className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 pb-20 lg:grid-cols-2 lg:items-center lg:gap-8 lg:pt-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-accent-glow/20 bg-bg-graphite/40 px-4 py-1.5 text-xs uppercase tracking-widest text-accent-glow">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-glow" />
              Live ecosystem
            </span>
          </motion.div>

          <motion.h1
            className="font-[family-name:var(--font-cormorant)] text-5xl font-light leading-[1.1] tracking-tight text-accent-warm sm:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.9 }}
          >
            Grow forests.
            <br />
            <span className="text-gradient-glow">Share stories.</span>
            <br />
            Change landscapes.
          </motion.h1>

          <motion.p
            className="max-w-lg text-lg leading-relaxed text-accent-warm/65"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            A living digital ecosystem where every planted tree becomes part
            of a larger movement.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8 }}
          >
            <Link
              href="/upload"
              className="group flex items-center gap-2 rounded-full bg-accent-moss px-7 py-3.5 text-sm font-semibold text-bg-charcoal transition:shadow-[0_0_40px_rgba(139,168,136,0.4)]"
            >
              <Sprout className="h-4 w-4" />
              Plant a Tree
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link
              href="#stories"
              className="rounded-full border border-accent-warm/20 px-7 py-3.5 text-sm font-medium text-accent-warm transition:border-accent-glow/40:text-accent-glow"
            >
              Explore Community
            </Link>
          </motion.div>
          <MobileLiveActivity />
        </div>

        <LiveActivityCards />
      </motion.div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <motion.div
          className="h-10 w-6 rounded-full border border-accent-warm/20 p-1"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="mx-auto h-2 w-1 rounded-full bg-accent-glow"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </section>
  );
}
