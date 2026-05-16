"use client";

import { liveActivities } from "@/lib/mock-data";

export function LiveForestActivity() {
  const items = [...liveActivities, ...liveActivities];

  return (
    <section className="border-y border-white/5 bg-noir-secondary/50 py-4 overflow-hidden">
      <div className="flex gap-12 whitespace-nowrap animate-marquee">
        {items.map((item, i) => (
          <span
            key={`${item.id}-${i}`}
            className="inline-flex shrink-0 items-center gap-2 text-sm text-noir-beige/70"
          >
            <span>{item.icon}</span>
            {item.message}
            <span className="text-noir-beige/30">·</span>
          </span>
        ))}
      </div>
    </section>
  );
}
