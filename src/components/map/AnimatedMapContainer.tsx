"use client";

import { motion } from "framer-motion";
import { Navigation, MapPin, Sprout } from "lucide-react";
import Link from "next/link";
import { ForestGlobe, type GlobeMarker } from "@/components/map/ForestGlobe";
import { useMemo } from "react";

interface AnimatedMapContainerProps {
  markers?: GlobeMarker[];
}

function aggregateRegions(markers: GlobeMarker[]) {
  const regionMap = new Map<
    string,
    { region: string; trees: number; lat: number; lng: number }
  >();

  for (const m of markers) {
    const key = m.region || "Unknown";
    const existing = regionMap.get(key);
    if (existing) {
      existing.trees += m.trees ?? 1;
      existing.lat = (existing.lat + m.lat) / 2;
      existing.lng = (existing.lng + m.lng) / 2;
    } else {
      regionMap.set(key, {
        region: key,
        trees: m.trees ?? 1,
        lat: m.lat,
        lng: m.lng,
      });
    }
  }

  return [...regionMap.values()].sort((a, b) => b.trees - a.trees);
}

export function AnimatedMapContainer({
  markers = [],
}: AnimatedMapContainerProps) {
  const regions = useMemo(() => aggregateRegions(markers), [markers]);
  const totalTrees = markers.reduce((acc, m) => acc + (m.trees ?? 1), 0);

  if (markers.length === 0) {
    return (
      <motion.div
        className="mx-6 flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-bg-charcoal/30 px-8 py-24 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <MapPin className="h-12 w-12 text-accent-glow" />
        <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-2xl text-accent-warm">
          No trees on the map yet
        </h2>
        <p className="mt-2 max-w-md text-sm text-accent-warm/50">
          Upload a story with your GPS location. Once approved, your tree will
          appear on the global forest map.
        </p>
        <Link
          href="/upload"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent-glow px-6 py-2.5 text-sm font-medium text-bg-charcoal"
        >
          <Sprout className="h-4 w-4" />
          Upload your first tree
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="w-full space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="mx-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ForestGlobe markers={markers} variant="full" />
        </div>

        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-4">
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
                {markers.length}
              </p>
            </div>
          </div>

          <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/5 bg-bg-charcoal/30 p-6 shadow-lg backdrop-blur-md">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-[family-name:var(--font-outfit)] text-sm font-semibold uppercase tracking-[0.2em] text-accent-moss">
                Active Regions
              </h3>
              <Navigation className="text-accent-glow/50" size={16} />
            </div>

            <div className="custom-scrollbar flex-1 space-y-4 overflow-y-auto pr-2">
              {regions.slice(0, 10).map((region) => (
                <div
                  key={region.region}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-accent-glow" />
                    <span className="text-sm font-medium text-accent-warm/90">
                      {region.region}
                    </span>
                  </div>
                  <span className="font-[family-name:var(--font-outfit)] text-sm font-bold text-accent-glow/80">
                    {region.trees}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

