import Link from "next/link";
import { VolunteerMovement } from "@/components/landing/VolunteerMovement";
import { FeaturedPlantersSection } from "@/components/landing/FeaturedPlantersSection";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default function CommunityPage() {
  return (
    <div className="pt-24">
      <div className="mx-auto max-w-7xl px-6 pb-8 text-center">
        <h1 className="font-[family-name:var(--font-cormorant)] text-5xl text-accent-warm">
          Join the movement
        </h1>
        <Button asChild className="mt-6">
          <Link href="/auth/signup">Become a planter</Link>
        </Button>
      </div>
      <VolunteerMovement />
      <FeaturedPlantersSection />
    </div>
  );
}
