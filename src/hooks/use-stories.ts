"use client";

import { useCallback, useEffect, useState } from "react";
import type { Story } from "@/types/database";

export function useInfiniteStories(filter?: { treeType?: string; featured?: boolean }) {
  const [stories, setStories] = useState<Story[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPage = useCallback(
    async (pageNum: number, reset = false) => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          page: String(pageNum),
          limit: "12",
        });
        if (filter?.treeType) params.set("treeType", filter.treeType);
        if (filter?.featured) params.set("featured", "true");

        const res = await fetch(`/api/stories?${params}`);
        if (!res.ok) throw new Error("Failed to load stories");
        const data = await res.json();

        setStories((prev) =>
          reset ? data.stories : [...prev, ...data.stories]
        );
        setHasMore(data.hasMore);
        setError(null);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Error loading feed");
      } finally {
        setLoading(false);
      }
    },
    [filter?.treeType, filter?.featured]
  );

  useEffect(() => {
    setPage(1);
    fetchPage(1, true);
  }, [fetchPage]);

  const loadMore = () => {
    if (!loading && hasMore) {
      const next = page + 1;
      setPage(next);
      fetchPage(next);
    }
  };

  return { stories, loading, error, hasMore, loadMore, refresh: () => fetchPage(1, true) };
}
