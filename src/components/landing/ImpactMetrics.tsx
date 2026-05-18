"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import type { PlatformStats } from "@/services/stats.service";

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) =>
    Math.floor(v).toLocaleString("en-IN")
  );

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 2,
      ease: "easeOut",
    });
    return controls.stop;
  }, [count, value]);

  useEffect(() => {
    const unsub = rounded.on("change", (v) => {
      if (ref.current) ref.current.textContent = v + suffix;
    });
    return unsub;
  }, [rounded, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

interface ImpactMetricsProps {
  stats: PlatformStats;
}

export function ImpactMetrics({ stats }: ImpactMetricsProps) {
  const items = [
    {
      label: "Trees Planted",
      value: stats.treesPlanted,
      suffix: stats.treesPlanted > 0 ? "+" : "",
    },
    {
      label: "Stories Shared",
      value: stats.storiesShared,
      suffix: "",
    },
    {
      label: "Active Planters",
      value: stats.activePlanters,
      suffix: "",
    },
    {
      label: "Regions Reached",
      value: stats.regionsReached,
      suffix: "",
    },
  ];

  return (
    <section id="impact" className="border-y border-white/5 bg-bg-graphite/20 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-accent-moss">
            Impact
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-4xl font-light text-accent-warm">
            The forest keeps growing
          </h2>
          <p className="mt-3 text-sm text-accent-warm/50">
            Live numbers from our community database
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <p className="font-[family-name:var(--font-cormorant)] text-4xl font-light text-accent-glow sm:text-5xl">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm text-accent-warm/50">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
