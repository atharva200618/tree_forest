import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";
import { Avatar } from "@/components/ui/avatar";
import type { TopPlanter } from "@/services/stats.service";
import { Sprout } from "lucide-react";

interface FeaturedPlantersProps {
  planters: TopPlanter[];
}

export function FeaturedPlanters({ planters }: FeaturedPlantersProps) {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-accent-moss">
            Featured planters
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-4xl font-light text-accent-warm">
            Leaders of the living forest
          </h2>
          <p className="mt-3 text-sm text-accent-warm/50">
            Ranked by verified trees from real community stories
          </p>
        </div>

        {planters.length === 0 ? (
          <GlassCard className="mx-auto max-w-lg p-10 text-center">
            <Sprout className="mx-auto h-10 w-10 text-accent-glow" />
            <p className="mt-4 text-lg text-accent-warm">No planters yet</p>
            <p className="mt-2 text-sm text-accent-warm/50">
              Upload your first tree story and appear on the leaderboard.
            </p>
            <Link
              href="/auth/signup"
              className="mt-6 inline-flex rounded-full bg-accent-glow px-6 py-2.5 text-sm font-medium text-bg-charcoal"
            >
              Join the movement
            </Link>
          </GlassCard>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {planters.map((planter, i) => (
              <GlassCard key={planter.id} className="relative p-6">
                <span className="absolute right-4 top-4 font-[family-name:var(--font-cormorant)] text-3xl text-accent-glow/30">
                  #{i + 1}
                </span>
                <Avatar
                  src={planter.avatar_url}
                  fallback={planter.username}
                  size="lg"
                />
                <h3 className="mt-4 text-xl font-medium text-accent-warm">
                  <Link
                    href={`/profile/${planter.username}`}
                    className="hover:text-accent-glow"
                  >
                    {planter.username}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-accent-glow">{planter.badgeLabel}</p>
                <div className="mt-4 flex gap-6 text-sm text-accent-warm/55">
                  <span>{planter.treesPlanted} trees</span>
                  <span>{planter.xp} XP</span>
                </div>
              </GlassCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
