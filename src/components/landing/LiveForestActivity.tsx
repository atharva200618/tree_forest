"use client";

import { useLiveActivity } from "@/hooks/useLiveActivity";
import { liveActivities } from "@/lib/mock-data";

const SEED = liveActivities.map((a) => ({
  id: a.id,
  icon: a.icon,
  message: a.message,
  time: a.time,
}));

export function LiveForestActivity() {
  const events = useLiveActivity(SEED);
  // Duplicate for seamless marquee loop
  const items = [...events, ...events];

  return (
    <section className="border-y border-white/5 bg-bg-midnight/50 py-4 overflow-hidden">
      <div className="flex gap-12 whitespace-nowrap animate-marquee">
        {items.map((item, i) => (
          <span
            key={`${item.id}-${i}`}
            className="inline-flex shrink-0 items-center gap-2 text-sm text-accent-warm/70"
          >
            <span>{item.icon}</span>
            {item.message}
            <span className="text-accent-warm/30">·</span>
          </span>
        ))}
      </div>
    </section>
  );
}
