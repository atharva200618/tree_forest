"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, X } from "lucide-react";
import { mapPins } from "@/lib/mock-data";
import type { MapPin as MapPinType } from "@/lib/types";
import { GlassCard } from "@/components/ui/GlassCard";

export function ForestMap() {
  const [selected, setSelected] = useState<MapPinType | null>(null);

  return (
    <section id="map" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-noir-teal">
            Interactive map
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-4xl font-light text-noir-beige sm:text-5xl">
            Every tree has a place
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-noir-beige/60">
            Explore plantations across the region. Click a glowing marker to
            open the story behind each tree.
          </p>
        </div>

        <GlassCard className="relative aspect-[16/9] overflow-hidden" hover={false}>
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(circle at 30% 40%, rgba(45, 106, 106, 0.25) 0%, transparent 40%),
                radial-gradient(circle at 70% 60%, rgba(31, 59, 45, 0.4) 0%, transparent 45%),
                linear-gradient(160deg, #0f1a2e 0%, #1a2838 50%, #0b1020 100%)
              `,
            }}
          />
          <div className="absolute inset-0 opacity-20">
            <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id="grid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="rgba(126,231,135,0.08)"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <p className="absolute left-4 top-4 rounded-full bg-noir-bg/60 px-3 py-1 text-xs text-noir-beige/50 backdrop-blur">
            Mapbox integration ready · Rajasthan preview
          </p>

          {mapPins.map((pin, i) => (
            <motion.button
              key={pin.id}
              type="button"
              className="absolute z-10"
              style={{
                left: `${20 + i * 18}%`,
                top: `${25 + (i % 3) * 20}%`,
              }}
              onClick={() => setSelected(pin)}
              animate={{
                scale: [1, 1.15, 1],
                boxShadow: [
                  "0 0 0 0 rgba(126,231,135,0.4)",
                  "0 0 0 12px rgba(126,231,135,0)",
                ],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: i * 0.4,
              }}
              aria-label={`${pin.treeType} planted by ${pin.planter}`}
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-noir-glow shadow-[0_0_20px_rgba(126,231,135,0.6)]">
                <MapPin className="h-2.5 w-2.5 text-noir-bg" />
              </span>
            </motion.button>
          ))}

          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className="absolute bottom-6 left-6 right-6 sm:left-auto sm:right-6 sm:w-80"
              >
                <GlassCard className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-lg font-medium text-noir-glow">
                        {selected.treeType} Tree
                      </p>
                      <p className="text-sm text-noir-beige/70">
                        Planted by {selected.planter}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      className="text-noir-beige/50 hover:text-noir-beige"
                      aria-label="Close"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-3 space-y-1 text-sm text-noir-beige/60">
                    <p>{selected.plantedAgo}</p>
                    <p className="text-noir-glow">{selected.status}</p>
                  </div>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>
        </GlassCard>
      </div>
    </section>
  );
}
