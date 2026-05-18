"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export interface LiveEvent {
  id: string;
  icon: string;
  message: string;
  time: string;
}

function toEvent(row: Record<string, unknown>): LiveEvent {
  const profile = row.profiles as { username?: string } | null;
  const username = profile?.username ?? "Someone";
  const treeType = (row.tree_type as string | null) ?? "tree";
  const location = (row.location_label as string | null) ?? "Rajasthan";

  return {
    id: row.id as string,
    icon: "🌱",
    message: `${username} planted a ${treeType} in ${location}`,
    time: "just now",
  };
}

/** Seed with recent DB stories so the ticker isn't empty on first load */
async function fetchRecent(): Promise<LiveEvent[]> {
  const supabase = createClient();
  const { data } = await supabase
    .from("stories")
    .select("id, tree_type, location_label, profiles:user_id(username)")
    .eq("status", "approved")
    .order("created_at", { ascending: false })
    .limit(8);

  return (data ?? []).map((row) => toEvent(row as Record<string, unknown>));
}

/** Returns live events seeded from DB + real-time inserts appended */
export function useLiveActivity(seed: LiveEvent[] = []) {
  const [events, setEvents] = useState<LiveEvent[]>(seed);

  // Load recent stories on mount
  useEffect(() => {
    fetchRecent().then((rows) => {
      if (rows.length > 0) setEvents(rows);
    });
  }, []);

  // Subscribe to real-time inserts.
  // IMPORTANT: Each hook instance gets its OWN unique channel name.
  // If two components share "landing-activity", Supabase throws:
  // "cannot add postgres_changes callbacks after subscribe()"
  useEffect(() => {
    const supabase = createClient();
    const channelName = `live-activity-${Math.random().toString(36).slice(2)}`;

    const channel = supabase
      .channel(channelName)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "stories" },
        (payload) => {
          const row = payload.new as Record<string, unknown>;
          setEvents((prev) =>
            [
              {
                id: row.id as string,
                icon: "🌱",
                message: `New ${(row.tree_type as string) ?? "tree"} story added from ${(row.location_label as string) ?? "Rajasthan"}`,
                time: "just now",
              },
              ...prev,
            ].slice(0, 20)
          );
        }
      )
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "likes" },
        () => {
          setEvents((prev) =>
            [
              {
                id: `like-${Date.now()}`,
                icon: "❤️",
                message: "Community loved a plantation story",
                time: "just now",
              },
              ...prev,
            ].slice(0, 20)
          );
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return events;
}
