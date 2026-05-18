import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CommunityStories } from "@/components/landing/CommunityStories";
import { ForestMap } from "@/components/landing/ForestMap";

export default function ExplorePage() {
  return (
    <div className="pt-24">
      <div className="mx-auto max-w-7xl px-6 pb-12 text-center">
        <h1 className="font-[family-name:var(--font-cormorant)] text-5xl text-accent-warm">
          Explore the living forest
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-accent-warm/60">
          Stories, maps, and planters — everything that makes this ecosystem breathe.
        </p>
        <Button asChild className="mt-8">
          <Link href="/feed">Open community feed</Link>
        </Button>
      </div>
      <CommunityStories />
      <ForestMap />
    </div>
  );
}
