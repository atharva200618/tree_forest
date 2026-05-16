"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { stories } from "@/lib/mock-data";
import { StoryCard } from "@/components/ui/StoryCard";

export function CommunityStories() {
  return (
    <section id="stories" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-noir-teal">
              Community stories
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-4xl font-light text-noir-beige sm:text-5xl">
              Instagram for forest growth
            </h2>
            <p className="mt-3 max-w-xl text-noir-beige/60">
              Plantation stories, before/after photos, and growth updates from
              real planters across Rajasthan and beyond.
            </p>
          </div>
          <Link
            href="/feed"
            className="inline-flex items-center gap-2 text-sm text-noir-glow hover:underline"
          >
            View full feed
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stories.map((story, i) => (
            <StoryCard key={story.id} story={story} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
