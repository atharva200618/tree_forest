"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { useLiveActivity } from "@/hooks/useLiveActivity";
import { liveActivities } from "@/lib/mock-data";

// Convert mock-data shape to LiveEvent seed so ticker isn't empty before DB loads
const SEED = liveActivities.map((a) => ({
  id: a.id,
  icon: a.icon,
  message: a.message,
  time: a.time,
}));

export function LiveActivityCards() {
  const events = useLiveActivity(SEED);
  const visible = events.slice(0, 5);

  return (
    <div className="relative hidden h-[480px] lg:block">
      {visible.map((item, i) => (
        <motion.div
          key={item.id}
          className="absolute w-72"
          style={{
            right: `${(i % 2) * 20}%`,
            top: `${i * 18}%`,
          }}
          initial={{ opacity: 0, x: 40 }}
          animate={{
            opacity: 1,
            x: 0,
            y: [0, -8, 0],
          }}
          transition={{
            opacity: { delay: 0.8 + i * 0.15, duration: 0.6 },
            x: { delay: 0.8 + i * 0.15, duration: 0.6 },
            y: {
              delay: 1.5 + i * 0.3,
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <GlassCard className="p-4">
            <div className="flex items-start gap-3">
              <span className="text-xl">{item.icon}</span>
              <div>
                <p className="text-sm leading-snug text-accent-warm">
                  {item.message}
                </p>
                <p className="mt-1 text-xs text-accent-warm/40">{item.time}</p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      ))}

      {/* Live indicator */}
      <div className="absolute -top-2 right-0 flex items-center gap-1.5 rounded-full border border-accent-glow/20 bg-bg-charcoal/80 px-3 py-1 text-xs text-accent-glow backdrop-blur-sm">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-glow" />
        Live
      </div>
    </div>
  );
}
