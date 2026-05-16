"use client";

import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { GlassCard } from "@/components/ui/GlassCard";
import { X } from "lucide-react";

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
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const [stories, setStories] = useState<MapStory[]>([]);
  const [selected, setSelected] = useState<MapStory | null>(null);
  const [filter, setFilter] = useState("");
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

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
    if (!mapContainer.current || !token) return;

    mapboxgl.accessToken = token;
    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/dark-v11",
      center: [75.8, 26.9],
      zoom: 5,
    });

    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl(), "top-right");

    return () => {
      map.remove();
    };
  }, [token]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const filtered = filter
      ? stories.filter((s) =>
          s.tree_type.toLowerCase().includes(filter.toLowerCase())
        )
      : stories;

    document.querySelectorAll(".mapboxgl-marker").forEach((el) => el.remove());

    filtered.forEach((story) => {
      const el = document.createElement("div");
      el.className =
        "h-4 w-4 cursor-pointer rounded-full bg-noir-glow shadow-[0_0_20px_rgba(126,231,135,0.7)] animate-pulse";
      el.addEventListener("click", () => setSelected(story));

      new mapboxgl.Marker(el)
        .setLngLat([story.longitude!, story.latitude!])
        .addTo(map);
    });
  }, [stories, filter]);

  if (!token) {
    return (
      <GlassCard className="flex aspect-[16/10] items-center justify-center p-8 text-center">
        <p className="text-noir-beige/60">
          Add <code className="text-noir-glow">NEXT_PUBLIC_MAPBOX_TOKEN</code> to
          enable the interactive forest map.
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
                ? "bg-noir-glow text-noir-bg"
                : "border border-white/10 text-noir-beige/60 hover:border-noir-glow/30"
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
                <p className="text-lg text-noir-glow">{selected.tree_type}</p>
                <p className="text-sm font-medium text-noir-beige">{selected.title}</p>
                <p className="text-xs text-noir-beige/50">
                  @{selected.profiles?.username} · {selected.location_label}
                </p>
              </div>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close">
                <X className="h-4 w-4 text-noir-beige/50" />
              </button>
            </div>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
