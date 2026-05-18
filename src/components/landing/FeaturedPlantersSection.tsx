import { FeaturedPlanters } from "@/components/landing/FeaturedPlanters";
import { getTopPlanters } from "@/services/stats.service";

export async function FeaturedPlantersSection() {
  const planters = await getTopPlanters(3);
  return <FeaturedPlanters planters={planters} />;
}
