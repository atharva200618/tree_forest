import Link from "next/link";
import { ArrowRight, Sprout } from "lucide-react";
import { StoryCard } from "@/components/ui/StoryCard";
import { GlassCard } from "@/components/ui/GlassCard";
import { getStories } from "@/services/stories.service";

export async function CommunityStories() {
  let stories: Awaited<ReturnType<typeof getStories>>["stories"] = [];

  try {
    const result = await getStories({ limit: 4, featured: false, status: "approved" });
    stories = result.stories;
  } catch {
    stories = [];
  }

  return (
    <section id="stories" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent-moss">
              Community stories
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-4xl font-light text-accent-warm sm:text-5xl">
              Real stories from real planters
            </h2>
            <p className="mt-3 max-w-xl text-accent-warm/60">
              Every post here is uploaded and approved by our community — no
              placeholders or demo content.
            </p>
          </div>
          <Link
            href="/feed"
            className="inline-flex items-center gap-2 text-sm text-accent-glow hover:underline"
          >
            View full feed
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {stories.length === 0 ? (
          <GlassCard className="flex flex-col items-center px-8 py-16 text-center">
            <Sprout className="h-12 w-12 text-accent-glow" />
            <h3 className="mt-4 font-[family-name:var(--font-cormorant)] text-2xl text-accent-warm">
              Be the first to share
            </h3>
            <p className="mt-2 max-w-md text-sm text-accent-warm/50">
              No approved stories yet. Plant a tree, upload your story, and it
              will appear here after review.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/auth/signup"
                className="rounded-full bg-accent-glow px-6 py-2.5 text-sm font-medium text-bg-charcoal"
              >
                Join Forest Noir
              </Link>
              <Link
                href="/upload"
                className="rounded-full border border-accent-glow/30 px-6 py-2.5 text-sm text-accent-glow"
              >
                Upload a story
              </Link>
            </div>
          </GlassCard>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stories.map((story, i) => (
              <StoryCard key={story.id} story={story} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
