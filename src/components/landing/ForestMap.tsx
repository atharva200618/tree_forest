"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { ForestGlobe, type GlobeMarker } from "@/components/map/ForestGlobe";

interface ForestMapMarker {
  id: string;
  lat: number;
  lng: number;
  region?: string;
  title?: string;
  tree_type?: string;
}

interface ForestMapProps {
  markers?: ForestMapMarker[];
}

export function ForestMap({ markers = [] }: ForestMapProps) {
  const globeMarkers: GlobeMarker[] = markers.map((m) => ({
    id: m.id,
    lat: m.lat,
    lng: m.lng,
    trees: 1,
    region: m.region ?? "Community",
    title: m.title,
    tree_type: m.tree_type,
  }));

  return (
    <section id="map" className="relative overflow-hidden px-6 py-32">
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-moss">
              Interactive Network
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-4xl font-light text-accent-warm sm:text-5xl">
              Every tree has a place
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-accent-warm/60">
              {globeMarkers.length > 0
                ? `${globeMarkers.length} verified plantations mapped by our community. Zoom, spin, and explore.`
                : "Upload a story with GPS to see the first trees appear on the global map."}
            </p>
          </div>
          <Link
            href="/map"
            className="group inline-flex items-center gap-2 rounded-full border border-accent-glow/20 bg-accent-glow/10 px-6 py-3 text-sm font-medium text-accent-glow transition-colors hover:text-white"
          >
            Explore global map
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {globeMarkers.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <ForestGlobe markers={globeMarkers} variant="preview" />
          </motion.div>
        ) : (
          <motion.div
            className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-bg-charcoal/30 px-8 py-20 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <MapPin className="h-10 w-10 text-accent-glow" />
            <p className="mt-4 text-lg text-accent-warm">Map is waiting for real trees</p>
            <p className="mt-2 max-w-md text-sm text-accent-warm/50">
              New uploads with location will show up here once approved by moderators.
            </p>
            <Link
              href="/upload"
              className="mt-6 rounded-full bg-accent-glow px-6 py-2.5 text-sm font-medium text-bg-charcoal"
            >
              Plant & pin on map
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}
