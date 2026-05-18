"use client";

import { motion } from "framer-motion";
import { Navigation } from "lucide-react";
import { ForestGlobe, type GlobeMarker } from "@/components/map/ForestGlobe";
import { useMemo } from "react";

interface AnimatedMapContainerProps {
  markers?: GlobeMarker[];
}

function aggregateRegions(markers: GlobeMarker[]) {
  const map = new Map<
    string,
    { region: string; trees: number; lat: number; lng: number }
  >();

  for (const m of markers) {
    const key = m.region || "Unknown";
    const existing = map.get(key);
    if (existing) {
      existing.trees += m.trees ?? 1;
      existing.lat = (existing.lat + m.lat) / 2;
      existing.lng = (existing.lng + m.lng) / 2;
    } else {
      map.set(key, {
        region: key,
        trees: m.trees ?? 1,
        lat: m.lat,
        lng: m.lng,
      });
    }
  }

  return [...map.values()].sort((a, b) => b.trees - a.trees);
}

export function AnimatedMapContainer({
  markers = [],
}: AnimatedMapContainerProps) {
  const displayMarkers = useMemo(() => {
    if (markers.length > 0) return markers;
    return [
      { id: "1", lat: 28.7041, lng: 77.1025, trees: 342, region: "Delhi" },
      { id: "2", lat: 19.076, lng: 72.8777, trees: 521, region: "Mumbai" },
      { id: "3", lat: 13.0827, lng: 80.2707, trees: 289, region: "Chennai" },
      { id: "4", lat: 23.1815, lng: 79.9864, trees: 198, region: "Indore" },
      { id: "5", lat: 12.9716, lng: 77.5946, trees: 456, region: "Bangalore" },
    ] satisfies GlobeMarker[];
  }, [markers]);

  const regions = useMemo(
    () => aggregateRegions(displayMarkers),
    [displayMarkers]
  );

  const totalTrees = displayMarkers.reduce(
    (acc, m) => acc + (m.trees ?? 1),
    0
  );

  return (
    <motion.div
      className="w-full space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="mx-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* 3D Globe */}
        <div className="lg:col-span-2">
          <ForestGlobe markers={displayMarkers} variant="full" />
        </div>

        {/* Stats sidebar */}
        <div className="flex flex-col gap-6">
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="flex flex-col rounded-2xl border border-white/5 bg-bg-charcoal/30 p-5 shadow-lg backdrop-blur-md">
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-accent-warm/50">
                Total Trees
              </p>
              <p className="mt-2 font-[family-name:var(--font-outfit)] text-3xl font-semibold text-accent-glow">
                {totalTrees.toLocaleString()}
              </p>
            </div>
            <div className="flex flex-col rounded-2xl border border-white/5 bg-bg-charcoal/30 p-5 shadow-lg backdrop-blur-md">
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-accent-warm/50">
                Live Nodes
              </p>
              <p className="mt-2 font-[family-name:var(--font-outfit)] text-3xl font-semibold text-white">
                {displayMarkers.length}
              </p>
            </div>
          </motion.div>

          <motion.div
            className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/5 bg-bg-charcoal/30 p-6 shadow-lg backdrop-blur-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              className="mb-6 flex items-center justify-between"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h3 className="font-[family-name:var(--font-outfit)] text-sm font-semibold uppercase tracking-[0.2em] text-accent-moss">
                Active Regions
              </h3>
              <Navigation className="text-accent-glow/50" size={16} />
            </motion.div>

            <div className="custom-scrollbar flex-1 space-y-4 overflow-y-auto pr-2">
              {regions.slice(0, 10).map((region, i) => (
                <motion.div
                  key={region.region}
                  className="group flex items-center justify-between"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-accent-glow transition-transform group-hover:scale-150" />
                    <span className="text-sm font-medium text-accent-warm/90 transition-colors group-hover:text-white">
                      {region.region}
                    </span>
                  </div>
                  <span className="font-[family-name:var(--font-outfit)] text-sm font-bold text-accent-glow/80 transition-colors group-hover:text-accent-glow">
                    {region.trees}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
