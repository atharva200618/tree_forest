"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as MaplibreMap, Marker } from "maplibre-gl";
import { GlassCard } from "@/components/ui/GlassCard";
import { X } from "lucide-react";

const FREE_MAP_STYLE =
  "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json";

interface MapStory {
  id: string;
  title: string;
  tree_type: string;
  latitude: number;
  longitude: number;
  location_label: string | null;
  image_url: string;
  created_at: string;
  profiles?: { username: string; avatar_url: string | null };
}

export function ForestMapbox() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MaplibreMap | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const [stories, setStories] = useState<MapStory[]>([]);
  const [selected, setSelected] = useState<MapStory | null>(null);
  const [filter, setFilter] = useState("");
  const [mapError, setMapError] = useState(false);

  useEffect(() => {
    fetch("/api/stories?limit=100")
      .then((r) => r.json())
      .then((d) => {
        const withCoords = (d.stories ?? []).filter(
          (s: MapStory) => s.latitude != null && s.longitude != null
        );
        setStories(withCoords);
      })
      .catch(() => setStories([]));
  }, []);

  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return;
    let destroyed = false;

    (async () => {
      const maplibregl = (await import("maplibre-gl")).default;
      await import("maplibre-gl/dist/maplibre-gl.css");
      if (destroyed || !mapContainer.current) return;

      const map = new maplibregl.Map({
        container: mapContainer.current,
        style: FREE_MAP_STYLE,
        center: [75.8, 26.9],
        zoom: 4,
      });

      map.on("style.load", () => {
        map.setProjection({ type: "globe" });
      });

      map.on("error", () => setMapError(true));
      map.addControl(new maplibregl.NavigationControl(), "top-right");
      mapRef.current = map;
    })();

    return () => {
      destroyed = true;
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    const filtered = filter
      ? stories.filter((s) =>
          s.tree_type.toLowerCase().includes(filter.toLowerCase())
        )
      : stories;

    import("maplibre-gl").then(({ Marker }) => {
      filtered.forEach((story) => {
        const el = document.createElement("div");
        el.className =
          "h-4 w-4 cursor-pointer rounded-full bg-[#6B9B7F] shadow-[0_0_20px_rgba(107,155,127,0.7)] animate-pulse";
        el.addEventListener("click", () => setSelected(story));

        const marker = new Marker({ element: el })
          .setLngLat([story.longitude!, story.latitude!])
          .addTo(map);

        markersRef.current.push(marker);
      });
    });
  }, [stories, filter]);

  if (mapError) {
    return (
      <GlassCard className="flex aspect-[16/10] items-center justify-center p-8 text-center">
        <p className="text-accent-warm/60">
          Map tiles could not load. Try refreshing the page.
        </p>
      </GlassCard>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {["", "Neem", "Peepal", "Banyan"].map((t) => (
          <button
            key={t || "all"}
            type="button"
            onClick={() => setFilter(t)}
            className={`rounded-full px-4 py-1.5 text-xs transition ${
              filter === t
                ? "bg-accent-glow text-bg-charcoal"
                : "border border-white/10 text-accent-warm/60:border-accent-glow/30"
            }`}
          >
            {t || "All trees"}
          </button>
        ))}
      </div>
      <div className="relative overflow-hidden rounded-2xl glass-card">
        <div ref={mapContainer} className="h-[60vh] min-h-[400px] w-full" />
        {selected && (
          <GlassCard className="absolute bottom-4 left-4 right-4 max-w-sm p-4 sm:left-auto">
            <div className="flex justify-between">
              <div>
                <p className="text-lg text-accent-glow">{selected.tree_type}</p>
                <p className="text-sm font-medium text-accent-warm">{selected.title}</p>
                <p className="text-xs text-accent-warm/50">
                  @{selected.profiles?.username} · {selected.location_label}
                </p>
              </div>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close">
                <X className="h-4 w-4 text-accent-warm/50" />
              </button>
            </div>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
