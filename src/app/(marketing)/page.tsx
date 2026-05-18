import { Hero } from "@/components/landing/Hero";
import { ScrollStory } from "@/components/landing/ScrollStory";
import { LiveForestActivity } from "@/components/landing/LiveForestActivity";
import { Mission } from "@/components/landing/Mission";
import { CommunityStories } from "@/components/landing/CommunityStories";
import { ForestMap } from "@/components/landing/ForestMap";
import { TreeGrowthShowcase } from "@/components/landing/TreeGrowthShowcase";
import { AIAssistantSection } from "@/components/landing/AIAssistantSection";
import { VolunteerMovement } from "@/components/landing/VolunteerMovement";
import { ImpactMetrics } from "@/components/landing/ImpactMetrics";
import { FeaturedPlanters } from "@/components/landing/FeaturedPlanters";
import { getStories } from "@/services/stories.service";
import { getPlatformStats, getTopPlanters } from "@/services/stats.service";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [{ stories }, stats, planters] = await Promise.all([
    getStories({ limit: 50, status: "approved" }),
    getPlatformStats(),
    getTopPlanters(3),
  ]);

  const realMarkers = stories
    .filter((s) => s.latitude && s.longitude)
    .map((s) => ({
      id: s.id,
      lat: s.latitude as number,
      lng: s.longitude as number,
      region: s.location_label ?? "Community",
      title: s.title,
      tree_type: s.tree_type,
    }));

  return (
    <>
      <Hero />
      <ScrollStory />
      <LiveForestActivity />
      <Mission />
      <CommunityStories />
      <ForestMap markers={realMarkers} />
      <TreeGrowthShowcase />
      <AIAssistantSection />
      <VolunteerMovement />
      <ImpactMetrics stats={stats} />
      <FeaturedPlanters planters={planters} />
    </>
  );
}
