"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import type { Map as MaplibreMap, Marker } from "maplibre-gl";
import { MapPin, Loader2 } from "lucide-react";

const FREE_MAP_STYLE =
  "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json";

const DEFAULT_CENTER: [number, number] = [77, 22];

interface LocationPickerProps {
  latitude: string;
  longitude: string;
  onChange: (lat: string, lng: string) => void;
}

export function LocationPicker({
  latitude,
  longitude,
  onChange,
}: LocationPickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MaplibreMap | null>(null);
  const markerRef = useRef<Marker | null>(null);
  const [mapReady, setMapReady] = useState(false);

  const setMarkerAt = useCallback(
    (lng: number, lat: number) => {
      const map = mapRef.current;
      if (!map) return;

      import("maplibre-gl").then(({ Marker }) => {
        markerRef.current?.remove();
        const el = document.createElement("div");
        el.className =
          "h-5 w-5 rounded-full border-2 border-white bg-accent-glow shadow-[0_0_16px_rgba(107,155,127,0.9)]";
        markerRef.current = new Marker({ element: el, draggable: true })
          .setLngLat([lng, lat])
          .addTo(map);

        markerRef.current.on("dragend", () => {
          const pos = markerRef.current?.getLngLat();
          if (pos) onChange(String(pos.lat), String(pos.lng));
        });
      });

      onChange(String(lat), String(lng));
    },
    [onChange]
  );

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    let destroyed = false;

    (async () => {
      const maplibregl = (await import("maplibre-gl")).default;
      await import("maplibre-gl/dist/maplibre-gl.css");
      if (destroyed || !containerRef.current) return;

      const initialLng = longitude ? Number(longitude) : DEFAULT_CENTER[0];
      const initialLat = latitude ? Number(latitude) : DEFAULT_CENTER[1];

      const map = new maplibregl.Map({
        container: containerRef.current,
        style: FREE_MAP_STYLE,
        center: [initialLng, initialLat],
        zoom: latitude && longitude ? 10 : 4,
      });

      mapRef.current = map;

      map.on("style.load", () => {
        map.setProjection({ type: "globe" });
        setMapReady(true);

        if (latitude && longitude) {
          setMarkerAt(Number(longitude), Number(latitude));
        }
      });

      map.on("click", (e) => {
        setMarkerAt(e.lngLat.lng, e.lngLat.lat);
        map.easeTo({ center: e.lngLat, zoom: Math.max(map.getZoom(), 8) });
      });
    })();

    return () => {
      destroyed = true;
      markerRef.current?.remove();
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [latitude, longitude, setMarkerAt]);

  useEffect(() => {
    if (!mapReady || !latitude || !longitude || !mapRef.current) return;
    const lng = Number(longitude);
    const lat = Number(latitude);
    if (Number.isNaN(lng) || Number.isNaN(lat)) return;

    const current = markerRef.current?.getLngLat();
    if (
      current &&
      Math.abs(current.lng - lng) < 0.0001 &&
      Math.abs(current.lat - lat) < 0.0001
    ) {
      return;
    }

    setMarkerAt(lng, lat);
    mapRef.current.easeTo({
      center: [lng, lat],
      zoom: Math.max(mapRef.current.getZoom(), 8),
    });
  }, [latitude, longitude, mapReady, setMarkerAt]);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-accent-warm">Pin on map</p>
        <p className="text-xs text-accent-warm/50">
          {latitude && longitude
            ? `${Number(latitude).toFixed(4)}, ${Number(longitude).toFixed(4)}`
            : "Click the map to drop a pin"}
        </p>
      </div>
      <div className="relative overflow-hidden rounded-xl border border-white/10">
        <div ref={containerRef} className="h-56 w-full" />
        {!mapReady && (
          <div className="absolute inset-0 flex items-center justify-center bg-bg-charcoal/80">
            <Loader2 className="h-6 w-6 animate-spin text-accent-glow" />
          </div>
        )}
        <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 text-xs text-accent-warm/80 backdrop-blur-md">
          <MapPin className="h-3.5 w-3.5 text-accent-glow" />
          Tap to place your tree
        </div>
      </div>
    </div>
  );
}
