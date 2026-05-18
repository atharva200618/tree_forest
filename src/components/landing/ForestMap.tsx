"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ForestGlobe, type GlobeMarker } from "@/components/map/ForestGlobe";

interface Marker {
  lat: number;
  lng: number;
}

interface ForestMapProps {
  markers?: Marker[];
}

export function ForestMap({ markers = [] }: ForestMapProps) {
  const globeMarkers: GlobeMarker[] =
    markers.length > 0
      ? markers.map((m, i) => ({
          id: `m-${i}`,
          lat: m.lat,
          lng: m.lng,
          trees: 1,
          region: "Community",
        }))
      : [
          { id: "1", lat: 27.2, lng: 73.7, region: "Rajasthan" },
          { id: "2", lat: 19.07, lng: 72.87, region: "Mumbai" },
          { id: "3", lat: 28.7, lng: 77.1, region: "Delhi" },
          { id: "4", lat: -3.46, lng: -62.21, region: "Amazon" },
          { id: "5", lat: 1.29, lng: 103.85, region: "Singapore" },
          { id: "6", lat: 35.67, lng: 139.65, region: "Tokyo" },
        ];

  return (
    <section id="map" className="relative overflow-hidden px-6 py-32">
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-moss">
              Interactive Network
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-4xl font-light text-accent-warm sm:text-5xl">
              Every tree has a place
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-accent-warm/60">
              Explore plantations across the world on a living 3D globe. Zoom in
              to continents, spin the earth, and discover where our community is
              growing forests.
            </p>
          </motion.div>
          <Link
            href="/map"
            className="group inline-flex items-center gap-2 rounded-full border border-accent-glow/20 bg-accent-glow/10 px-6 py-3 text-sm font-medium text-accent-glow transition-colors hover:text-white"
          >
            Explore global map
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <ForestGlobe markers={globeMarkers} variant="preview" />
        </motion.div>
      </div>
    </section>
  );
}
