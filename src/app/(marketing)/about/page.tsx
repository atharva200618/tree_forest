import { Mission } from "@/components/landing/Mission";
import { ImpactMetricsSection } from "@/components/landing/ImpactMetricsSection";

export const dynamic = "force-dynamic";

export default function AboutPage() {
  return (
    <div className="pt-24">
      <Mission />
      <ImpactMetricsSection />
    </div>
  );
}
