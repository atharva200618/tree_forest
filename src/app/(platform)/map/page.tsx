import { AnimatedMapContainer } from "@/components/map/AnimatedMapContainer";
import { getStories } from "@/services/stories.service";

// Opt out of static rendering so the map is always fresh
export const dynamic = "force-dynamic";

export default async function MapPage() {
  // Fetch real stories that have coordinates
  const { stories } = await getStories({ limit: 100, status: "approved" });
  
  // Filter stories with valid coordinates and format them for the map
  const realMarkers = stories
    .filter((s) => s.latitude && s.longitude)
    .map((s) => ({
      id: s.id,
      lat: s.latitude as number,
      lng: s.longitude as number,
      trees: 1,
      region: s.location_label || "Unknown",
      title: s.title,
      tree_type: s.tree_type,
      image_url: s.image_url,
      username: s.profiles?.username,
    }));

  return (
    <div className="space-y-6 py-8">
      <div className="px-6">
        <h1 className="font-[family-name:var(--font-cormorant)] text-4xl text-accent-warm">
          Global Forest Map
        </h1>
        <p className="mt-1 text-sm text-accent-warm/50">
          Interactive ecosystem · Real-time community growth
        </p>
      </div>
      <AnimatedMapContainer markers={realMarkers} />
    </div>
  );
}
