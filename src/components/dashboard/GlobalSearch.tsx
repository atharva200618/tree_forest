"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

interface GlobalSearchProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GlobalSearch({ open, onOpenChange }: GlobalSearchProps) {
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{
    users: { id: string; username: string; avatar_url: string | null }[];
    stories: { id: string; title: string; tree_type: string }[];
    treeTypes: string[];
  } | null>(null);

  useEffect(() => {
    if (!open) {
      setQ("");
      setResults(null);
    }
  }, [open]);

  useEffect(() => {
    if (q.length < 2) {
      setResults(null);
      return;
    }
    const t = setTimeout(async () => {
      setLoading(true);
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setResults(data);
      setLoading(false);
    }, 300);
    return () => clearTimeout(t);
  }, [q]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-bg-charcoal/80 p-4 pt-20 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 glass-card p-4">
        <div className="flex items-center gap-2">
          <Search className="h-4 w-4 text-accent-glow" />
          <Input
            autoFocus
            placeholder="Search users, trees, locations..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="border-0 bg-transparent focus-visible:ring-0"
          />
          <button type="button" onClick={() => onOpenChange(false)} aria-label="Close">
            <X className="h-4 w-4 text-accent-warm/50" />
          </button>
        </div>
        <div className="mt-4 max-h-80 overflow-y-auto space-y-4">
          {loading && (
            <div className="space-y-2">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          )}
          {results && (
            <>
              {results.users.length > 0 && (
                <div>
                  <p className="mb-2 text-xs uppercase tracking-widest text-accent-moss">Users</p>
                  {results.users.map((u) => (
                    <Link
                      key={u.id}
                      href={`/profile/${u.username}`}
                      onClick={() => onOpenChange(false)}
                      className="block rounded-lg px-2 py-2 text-sm text-accent-warm:bg-white/5"
                    >
                      @{u.username}
                    </Link>
                  ))}
                </div>
              )}
              {results.stories.length > 0 && (
                <div>
                  <p className="mb-2 text-xs uppercase tracking-widest text-accent-moss">Stories</p>
                  {results.stories.map((s) => (
                    <Link
                      key={s.id}
                      href={`/feed?story=${s.id}`}
                      onClick={() => onOpenChange(false)}
                      className="block rounded-lg px-2 py-2 text-sm text-accent-warm:bg-white/5"
                    >
                      {s.title} · {s.tree_type}
                    </Link>
                  ))}
                </div>
              )}
              {q.length >= 2 && !loading && results.users.length === 0 && results.stories.length === 0 && (
                <p className="text-sm text-accent-warm/40">No results found</p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
