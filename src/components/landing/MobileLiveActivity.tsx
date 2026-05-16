"use client";

import { liveActivities } from "@/lib/mock-data";
import { GlassCard } from "@/components/ui/GlassCard";

export function MobileLiveActivity() {
  return (
    <div className="mt-8 space-y-3 lg:hidden">
      {liveActivities.slice(0, 3).map((item) => (
        <GlassCard key={item.id} className="p-3">
          <div className="flex items-center gap-3 text-sm">
            <span>{item.icon}</span>
            <span className="text-noir-beige/80">{item.message}</span>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}
