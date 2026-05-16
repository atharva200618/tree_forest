"use client";

import { motion } from "framer-motion";
import { liveActivities } from "@/lib/mock-data";
import { GlassCard } from "@/components/ui/GlassCard";

export function LiveActivityCards() {
  return (
    <div className="relative hidden h-[480px] lg:block">
      {liveActivities.map((item, i) => (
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
            <motion.div className="flex items-start gap-3">
              <span className="text-xl">{item.icon}</span>
              <div>
                <p className="text-sm leading-snug text-noir-beige">
                  {item.message}
                </p>
                <p className="mt-1 text-xs text-noir-beige/40">{item.time}</p>
              </div>
            </motion.div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
}
