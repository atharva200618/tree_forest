"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { impactStats } from "@/lib/mock-data";

function AnimatedNumber({ value, suffix }: { value: string; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const count = useMotionValue(0);
  const numeric = parseInt(value.replace(/,/g, ""), 10);
  const rounded = useTransform(count, (v) =>
    Math.floor(v).toLocaleString("en-IN")
  );

  useEffect(() => {
    const controls = animate(count, numeric, {
      duration: 2,
      ease: "easeOut",
    });
    return controls.stop;
  }, [count, numeric]);

  useEffect(() => {
    const unsub = rounded.on("change", (v) => {
      if (ref.current) ref.current.textContent = v + suffix;
    });
    return unsub;
  }, [rounded, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export function ImpactMetrics() {
  return (
    <section id="impact" className="border-y border-white/5 bg-noir-forest/20 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-noir-teal">
            Impact
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-4xl font-light text-noir-beige">
            The forest keeps growing
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {impactStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <p className="font-[family-name:var(--font-cormorant)] text-4xl font-light text-noir-glow sm:text-5xl">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm text-noir-beige/50">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
