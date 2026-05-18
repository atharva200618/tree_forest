"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import type { GeoJSONSource, Map as MaplibreMap } from "maplibre-gl";
import createGlobe from "cobe";
import { motion, AnimatePresence } from "framer-motion";
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Globe,
  MapPin,
  X,
  Loader2,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

export interface GlobeMarker {
  id: string;
  lat: number;
  lng: number;
  title?: string;
  region?: string;
  trees?: number;
  tree_type?: string;
  image_url?: string;
  username?: string;
}

interface ForestGlobeProps {
  markers?: GlobeMarker[];
  variant?: "preview" | "full";
  className?: string;
  onMarkerSelect?: (marker: GlobeMarker | null) => void;
}

const DEFAULT_VIEW = { center: [77, 22] as [number, number], zoom: 1.5 };

/** Free vector tiles — no API key required (CARTO + OpenStreetMap) */
const FREE_MAP_STYLE =
  "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json";

function markersToGeoJSON(markers: GlobeMarker[]) {
  return {
    type: "FeatureCollection" as const,
    features: markers.map((m) => ({
      type: "Feature" as const,
      properties: {
        id: m.id,
        title: m.title ?? "",
        region: m.region ?? "Unknown",
        tree_type: m.tree_type ?? "Tree",
        image_url: m.image_url ?? "",
        username: m.username ?? "",
      },
      geometry: {
        type: "Point" as const,
        coordinates: [m.lng, m.lat],
      },
    })),
  };
}

/* ─── Cobe 3D Globe (free WebGL fallback — zero API key) ─── */
function CobeGlobe({
  markers,
  variant,
  className,
  onMarkerSelect,
}: ForestGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const phiRef = useRef(0);
  const thetaRef = useRef(0.25);
  const [size, setSize] = useState({ width: 600, height: 600 });
  const [selected, setSelected] = useState<GlobeMarker | null>(null);
  const isPreview = variant === "preview";

  const cobeMarkers = useMemo(
    () =>
      markers?.map((m) => ({
        location: [m.lat, m.lng] as [number, number],
        size: isPreview ? 0.04 : 0.06,
      })) ?? [],
    [markers, isPreview]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const onResize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      setSize({ width: w, height: h });
    };
    onResize();
    window.addEventListener("resize", onResize);

    let width = 0;
    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: size.width * 2,
      height: size.height * 2,
      phi: 0,
      theta: thetaRef.current,
      dark: 1,
      diffuse: 1.4,
      mapSamples: 20000,
      mapBrightness: 8,
      baseColor: [0.08, 0.12, 0.18],
      markerColor: [0.42, 0.77, 0.5],
      glowColor: [0.15, 0.35, 0.25],
      markers: cobeMarkers,
      onRender: (state: { phi: number; theta: number; width: number; height: number }) => {
        if (pointerInteracting.current === null && !selected) {
          phiRef.current += isPreview ? 0.004 : 0.002;
        }
        state.phi = phiRef.current + pointerInteractionMovement.current;
        state.theta = thetaRef.current;
        state.width = width * 2;
        state.height = width * 2;
      },
    } as Parameters<typeof createGlobe>[1]);

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        width = entry.contentRect.width;
      }
    });
    ro.observe(canvas.parentElement!);

    return () => {
      globe.destroy();
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, [cobeMarkers, isPreview, selected, size.width, size.height]);

  const handleReset = () => {
    phiRef.current = 0;
    thetaRef.current = 0.25;
    pointerInteractionMovement.current = 0;
    setSelected(null);
    onMarkerSelect?.(null);
  };

  return (
    <motion.div
      className={`relative overflow-hidden rounded-3xl border border-white/5 bg-bg-charcoal/40 shadow-2xl ${className ?? ""}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div
        className={`relative w-full ${isPreview ? "aspect-[4/3] md:aspect-[21/9]" : "h-[500px] md:h-[600px]"}`}
        onPointerDown={(e) => {
          pointerInteracting.current = e.clientX;
        }}
        onPointerUp={() => {
          pointerInteracting.current = null;
        }}
        onPointerOut={() => {
          pointerInteracting.current = null;
        }}
        onMouseMove={(e) => {
          if (pointerInteracting.current !== null) {
            const delta = e.clientX - pointerInteracting.current;
            pointerInteractionMovement.current = delta / 120;
            phiRef.current += delta / 120;
            pointerInteracting.current = e.clientX;
          }
        }}
        onWheel={(e) => {
          thetaRef.current = Math.max(
            0.1,
            Math.min(1.2, thetaRef.current + e.deltaY * 0.001)
          );
        }}
      >
        <canvas
          ref={canvasRef}
          className="h-full w-full cursor-grab active:cursor-grabbing"
          style={{ contain: "layout paint size" }}
        />

        {/* Atmosphere vignette */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, transparent 35%, rgba(2,6,23,0.55) 100%)",
          }}
        />

        <GlobeControls
          isPreview={isPreview}
          onReset={handleReset}
          onZoomIn={() => {
            thetaRef.current = Math.max(0.1, thetaRef.current - 0.15);
          }}
          onZoomOut={() => {
            thetaRef.current = Math.min(1.2, thetaRef.current + 0.15);
          }}
          label="3D Globe · Drag to rotate · Scroll to zoom"
        />
      </div>

      <AnimatePresence>
        {selected && !isPreview && (
          <MarkerPopup marker={selected} onClose={() => {
            setSelected(null);
            onMarkerSelect?.(null);
          }} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─── MapLibre 3D Globe (free — no API key) ─── */
function MapLibreGlobe({
  markers = [],
  variant,
  className,
  onMarkerSelect,
  onFallback,
}: ForestGlobeProps & { onFallback?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MaplibreMap | null>(null);
  const markersRef = useRef(markers);
  const onSelectRef = useRef(onMarkerSelect);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<GlobeMarker | null>(null);
  const isPreview = variant === "preview";

  markersRef.current = markers;
  onSelectRef.current = onMarkerSelect;

  const markerMap = useMemo(() => {
    const map = new Map<string, GlobeMarker>();
    markers.forEach((m) => map.set(m.id, m));
    return map;
  }, [markers]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    let spinInterval: ReturnType<typeof setInterval> | null = null;
    let destroyed = false;

    (async () => {
      const maplibregl = (await import("maplibre-gl")).default;
      await import("maplibre-gl/dist/maplibre-gl.css");
      if (destroyed || !containerRef.current) return;

      const map = new maplibregl.Map({
        container: containerRef.current,
        style: FREE_MAP_STYLE,
        center: DEFAULT_VIEW.center,
        zoom: DEFAULT_VIEW.zoom,
        pitch: 0,
        bearing: 0,
      });

      mapRef.current = map;

      map.addControl(
        new maplibregl.NavigationControl({ visualizePitch: true }),
        "top-right"
      );

      map.on("error", () => {
        onFallback?.();
      });

      map.on("style.load", () => {
        map.setProjection({ type: "globe" });

        const mapWithFog = map as MaplibreMap & {
          setFog?: (spec: Record<string, string | number>) => void;
        };
        mapWithFog.setFog?.({
          color: "rgb(2, 6, 23)",
          "high-color": "#1a2838",
          "horizon-blend": 0.08,
          "space-color": "#020617",
          "star-intensity": 0.15,
        });

        if (map.getSource("forest-trees")) {
          setReady(true);
          return;
        }

        map.addSource("forest-trees", {
          type: "geojson",
          data: markersToGeoJSON(markersRef.current),
          cluster: true,
          clusterMaxZoom: 12,
          clusterRadius: 60,
        });

        map.addLayer({
          id: "cluster-glow",
          type: "circle",
          source: "forest-trees",
          filter: ["has", "point_count"],
          paint: {
            "circle-color": "rgba(107, 155, 127, 0.15)",
            "circle-radius": [
              "step",
              ["get", "point_count"],
              28, 5, 36, 20, 48, 50, 60,
            ],
            "circle-blur": 1,
          },
        });

        map.addLayer({
          id: "clusters",
          type: "circle",
          source: "forest-trees",
          filter: ["has", "point_count"],
          paint: {
            "circle-color": [
              "step",
              ["get", "point_count"],
              "#6B9B7F",
              10,
              "#8BA888",
              50,
              "#C6D8C0",
            ],
            "circle-radius": [
              "step",
              ["get", "point_count"],
              16, 5, 22, 20, 30, 50, 40,
            ],
            "circle-stroke-width": 2,
            "circle-stroke-color": "rgba(234, 231, 220, 0.4)",
          },
        });

        map.addLayer({
          id: "cluster-count",
          type: "symbol",
          source: "forest-trees",
          filter: ["has", "point_count"],
          layout: {
            "text-field": ["get", "point_count_abbreviated"],
            "text-size": 12,
          },
          paint: { "text-color": "#020617" },
        });

        map.addLayer({
          id: "unclustered-point-glow",
          type: "circle",
          source: "forest-trees",
          filter: ["!", ["has", "point_count"]],
          paint: {
            "circle-color": "rgba(107, 155, 127, 0.35)",
            "circle-radius": 14,
            "circle-blur": 0.8,
          },
        });

        map.addLayer({
          id: "unclustered-point",
          type: "circle",
          source: "forest-trees",
          filter: ["!", ["has", "point_count"]],
          paint: {
            "circle-color": "#6B9B7F",
            "circle-radius": 7,
            "circle-stroke-width": 2,
            "circle-stroke-color": "#EAE7DC",
          },
        });

        setReady(true);
      });

      map.on("click", "clusters", async (e) => {
        const features = map.queryRenderedFeatures(e.point, {
          layers: ["clusters"],
        });
        if (!features.length) return;
        const clusterId = features[0].properties?.cluster_id as number;
        const source = map.getSource("forest-trees") as GeoJSONSource;
        try {
          const zoom = await source.getClusterExpansionZoom(clusterId);
          map.easeTo({
            center: (features[0].geometry as GeoJSON.Point).coordinates as [
              number,
              number,
            ],
            zoom,
            duration: 800,
          });
        } catch {
          /* cluster expansion unavailable */
        }
      });

      map.on("click", "unclustered-point", (e) => {
        if (!e.features?.length) return;
        const props = e.features[0].properties;
        const coords = (e.features[0].geometry as GeoJSON.Point).coordinates;
        const marker = markerMap.get(props?.id ?? "") ?? {
          id: props?.id ?? "",
          lat: coords[1],
          lng: coords[0],
          title: props?.title,
          region: props?.region,
          tree_type: props?.tree_type,
        };
        setSelected(marker);
        onSelectRef.current?.(marker);
        map.easeTo({
          center: [coords[0], coords[1]],
          zoom: Math.max(map.getZoom(), 8),
          duration: 1000,
          pitch: 45,
        });
      });

      ["clusters", "unclustered-point"].forEach((layer) => {
        map.on("mouseenter", layer, () => {
          map.getCanvas().style.cursor = "pointer";
        });
        map.on("mouseleave", layer, () => {
          map.getCanvas().style.cursor = "";
        });
      });

      if (isPreview) {
        spinInterval = setInterval(() => {
          if (mapRef.current) {
            map.setBearing(map.getBearing() + 0.12);
          }
        }, 50);
      }
    })();

    return () => {
      destroyed = true;
      if (spinInterval) clearInterval(spinInterval);
      mapRef.current?.remove();
      mapRef.current = null;
      setReady(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPreview, onFallback]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    const source = map.getSource("forest-trees") as GeoJSONSource | undefined;
    if (source) source.setData(markersToGeoJSON(markers));
  }, [markers, ready]);

  const handleZoomIn = () => {
    mapRef.current?.easeTo({ zoom: mapRef.current.getZoom() + 1.5, duration: 400 });
  };
  const handleZoomOut = () => {
    mapRef.current?.easeTo({ zoom: mapRef.current.getZoom() - 1.5, duration: 400 });
  };
  const handleReset = () => {
    mapRef.current?.easeTo({
      center: DEFAULT_VIEW.center,
      zoom: DEFAULT_VIEW.zoom,
      pitch: 0,
      bearing: 0,
      duration: 1200,
    });
    setSelected(null);
    onMarkerSelect?.(null);
  };

  return (
    <motion.div
      className={`relative overflow-hidden rounded-3xl border border-white/5 shadow-2xl ${className ?? ""}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className={`relative w-full ${isPreview ? "aspect-[4/3] md:aspect-[21/9]" : "h-[500px] md:h-[600px]"}`}
      >
        <div ref={containerRef} className="h-full w-full" />

        {!ready && (
          <div className="absolute inset-0 flex items-center justify-center bg-bg-charcoal/80 backdrop-blur-sm">
            <Loader2 className="h-8 w-8 animate-spin text-accent-glow" />
          </div>
        )}

        <GlobeControls
          isPreview={isPreview}
          onReset={handleReset}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          label="3D Earth · Free OpenStreetMap · Pinch or scroll to zoom"
        />
      </motion.div>

      <AnimatePresence>
        {selected && !isPreview && (
          <MarkerPopup
            marker={selected}
            onClose={() => {
              setSelected(null);
              onMarkerSelect?.(null);
            }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─── Shared UI pieces ─── */
function GlobeControls({
  isPreview,
  onReset,
  onZoomIn,
  onZoomOut,
  label,
}: {
  isPreview: boolean;
  onReset: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  label: string;
}) {
  return (
    <>
      <motion.div
        className="absolute right-4 top-4 z-20 flex flex-col gap-2"
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GlobeButton onClick={onZoomIn} aria-label="Zoom in">
          <ZoomIn size={18} />
        </GlobeButton>
        <GlobeButton onClick={onZoomOut} aria-label="Zoom out">
          <ZoomOut size={18} />
        </GlobeButton>
        <GlobeButton onClick={onReset} aria-label="Reset view">
          <RotateCcw size={16} />
        </GlobeButton>
      </motion.div>

      <motion.div
        className="absolute bottom-4 left-4 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-4 py-2 backdrop-blur-md"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Globe className="h-4 w-4 text-accent-glow animate-pulse" />
        <p className="text-xs font-medium tracking-wide text-accent-warm/80">
          {isPreview ? "Live 3D Globe Preview" : label}
        </p>
      </motion.div>
    </>
  );
}

function GlobeButton({
  children,
  onClick,
  "aria-label": ariaLabel,
}: {
  children: React.ReactNode;
  onClick: () => void;
  "aria-label": string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-bg-charcoal/80 text-accent-warm backdrop-blur-md transition-colors hover:bg-accent-glow hover:text-bg-charcoal"
    >
      {children}
    </button>
  );
}

function MarkerPopup({
  marker,
  onClose,
}: {
  marker: GlobeMarker;
  onClose: () => void;
}) {
  return (
    <motion.div
      className="absolute bottom-20 left-4 right-4 z-30 sm:left-6 sm:right-auto sm:max-w-xs"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
    >
      <GlassCard className="p-4">
        <motion.div className="flex justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-accent-glow" />
              <p className="truncate text-lg text-accent-glow">
                {marker.tree_type ?? "Tree"}
              </p>
            </div>
            {marker.title && (
              <p className="mt-1 truncate text-sm font-medium text-accent-warm">
                {marker.title}
              </p>
            )}
            <p className="mt-1 text-xs text-accent-warm/50">
              {marker.region}
              {marker.username ? ` · @${marker.username}` : ""}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 text-accent-warm/50 hover:text-accent-warm"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
        {marker.image_url && (
          <motion.img
            src={marker.image_url}
            alt={marker.title ?? "Tree"}
            className="mt-3 h-28 w-full rounded-xl object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        )}
      </GlassCard>
    </motion.div>
  );
}

/* ─── Public export — 100% free, no API key ─── */
export function ForestGlobe(props: ForestGlobeProps) {
  const [useCobe, setUseCobe] = useState(false);

  if (useCobe) {
    return <CobeGlobe {...props} />;
  }

  return (
    <MapLibreGlobe {...props} onFallback={() => setUseCobe(true)} />
  );
}
