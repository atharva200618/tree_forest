"use client";

import { motion } from "framer-motion";
import { Bot, Leaf, MapPin, Droplets } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

const features = [
  {
    icon: MapPin,
    title: "Local recommendations",
    desc: "Which tree is best for Rajasthan? Hot climate picks, village-friendly species.",
  },
  {
    icon: Droplets,
    title: "Care guidance",
    desc: "Watering schedules for Neem, survival tips for dry seasons.",
  },
  {
    icon: Leaf,
    title: "Story uploads",
    desc: "Step-by-step help to share your plantation and growth updates.",
  },
];

const samplePrompts = [
  "Which tree is best for Rajasthan?",
  "How often should I water Neem?",
  "Suggest trees for hot climate.",
];

export function AIAssistantSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="grid gap-12 lg:grid-cols-2 lg:items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent-moss">
              AI guidance
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-4xl font-light text-accent-warm sm:text-5xl">
              Calm, smart, environment-focused
            </h2>
            <p className="mt-4 text-accent-warm/60">
              Not a cheap support widget — a premium forest companion that
              guides planters with local wisdom and environmental care.
            </p>

            <ul className="mt-8 space-y-4">
              {features.map((f) => (
                <li key={f.title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-moss/20">
                    <f.icon className="h-5 w-5 text-accent-glow" />
                  </div>
                  <div>
                    <p className="font-medium text-accent-warm">{f.title}</p>
                    <p className="text-sm text-accent-warm/55">{f.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-xs text-accent-warm/40">
              Coming soon: AI tree recommendations · image health analysis
            </p>
          </div>

          <GlassCard className="p-6">
            <motion.div className="mb-4 flex items-center gap-3 border-b border-white/5 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-glow/20 animate-pulse-glow">
                <Bot className="h-5 w-5 text-accent-glow" />
              </div>
              <div>
                <p className="font-medium text-accent-warm">Forest Guide</p>
                <p className="text-xs text-accent-glow">Online · Premium assistant</p>
              </div>
            </motion.div>

            <div className="space-y-3">
              {samplePrompts.map((prompt, i) => (
                <motion.div
                  key={prompt}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="rounded-xl border border-white/5 bg-bg-charcoal/50 px-4 py-3 text-sm text-accent-warm/70"
                >
                  {prompt}
                </motion.div>
              ))}
              <div className="rounded-xl border border-accent-glow/20 bg-bg-graphite/30 px-4 py-4 text-sm leading-relaxed text-accent-warm/80">
                For Rajasthan&apos;s heat, Neem and Peepal thrive with deep
                watering twice weekly in summer. Plant near structures for
                shade — students love helping water at schools.
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
