import { ImpactMetrics } from "@/components/landing/ImpactMetrics";
import { getPlatformStats } from "@/services/stats.service";

export async function ImpactMetricsSection() {
  const stats = await getPlatformStats();
  return <ImpactMetrics stats={stats} />;
}
