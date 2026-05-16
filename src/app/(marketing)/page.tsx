import { Hero } from "@/components/landing/Hero";
import { LiveForestActivity } from "@/components/landing/LiveForestActivity";
import { Mission } from "@/components/landing/Mission";
import { CommunityStories } from "@/components/landing/CommunityStories";
import { ForestMap } from "@/components/landing/ForestMap";
import { TreeGrowthShowcase } from "@/components/landing/TreeGrowthShowcase";
import { AIAssistantSection } from "@/components/landing/AIAssistantSection";
import { VolunteerMovement } from "@/components/landing/VolunteerMovement";
import { ImpactMetrics } from "@/components/landing/ImpactMetrics";
import { FeaturedPlanters } from "@/components/landing/FeaturedPlanters";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LiveForestActivity />
      <Mission />
      <CommunityStories />
      <ForestMap />
      <TreeGrowthShowcase />
      <AIAssistantSection />
      <VolunteerMovement />
      <ImpactMetrics />
      <FeaturedPlanters />
    </>
  );
}
