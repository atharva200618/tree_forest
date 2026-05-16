"use client";

import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import { useInfiniteStories } from "@/hooks/use-stories";
import { FeedCard } from "./FeedCard";
import { Skeleton } from "@/components/ui/skeleton";
import type { Story } from "@/types/database";

export function FeedView() {
  const { stories, loading, error, hasMore, loadMore } = useInfiniteStories();
  const { ref, inView } = useInView({ threshold: 0 });

  useEffect(() => {
    if (inView && hasMore && !loading) loadMore();
  }, [inView, hasMore, loading, loadMore]);

  if (error && stories.length === 0) {
    return (
      <div className="rounded-2xl glass-card p-8 text-center text-noir-beige/60">
        <p>{error}</p>
        <p className="mt-2 text-sm">
          Connect Supabase and run the migration to load live stories.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="font-[family-name:var(--font-cormorant)] text-3xl text-noir-beige">
          Community Feed
        </h1>
        <p className="mt-1 text-sm text-noir-beige/50">
          Plantation stories · growth updates · community drives
        </p>
      </div>

      {stories.length === 0 && loading ? (
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="aspect-[4/5] w-full sm:aspect-[16/10]" />
          ))}
        </div>
      ) : (
        stories.map((story: Story, i) => (
          <FeedCard key={story.id} story={story} index={i} />
        ))
      )}

      <div ref={ref} className="h-8">
        {loading && stories.length > 0 && (
          <Skeleton className="h-24 w-full" />
        )}
      </div>
    </div>
  );
}
