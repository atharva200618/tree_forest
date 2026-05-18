import { createClient } from "@/lib/supabase/server";

export interface PlatformStats {
  treesPlanted: number;
  storiesShared: number;
  activePlanters: number;
  regionsReached: number;
}

export interface TopPlanter {
  id: string;
  username: string;
  avatar_url: string | null;
  xp: number;
  treesPlanted: number;
  stories: number;
  badgeLabel: string;
}

export async function getPlatformStats(): Promise<PlatformStats> {
  const supabase = await createClient();

  const [approvedStories, profiles, locations] = await Promise.all([
    supabase
      .from("stories")
      .select("id", { count: "exact", head: true })
      .eq("status", "approved"),
    supabase.from("profiles").select("id", { count: "exact", head: true }),
    supabase
      .from("stories")
      .select("location_label")
      .eq("status", "approved")
      .not("location_label", "is", null),
  ]);

  const treesPlanted = approvedStories.count ?? 0;
  const uniqueRegions = new Set(
    (locations.data ?? [])
      .map((r) => r.location_label?.trim())
      .filter((label): label is string => Boolean(label && label.length > 0))
  );

  return {
    treesPlanted,
    storiesShared: treesPlanted,
    activePlanters: profiles.count ?? 0,
    regionsReached: uniqueRegions.size,
  };
}

export async function getTopPlanters(limit = 3): Promise<TopPlanter[]> {
  const supabase = await createClient();

  const { data: approvedStories } = await supabase
    .from("stories")
    .select("user_id")
    .eq("status", "approved");

  if (!approvedStories?.length) return [];

  const countByUser = new Map<string, number>();
  for (const row of approvedStories) {
    countByUser.set(row.user_id, (countByUser.get(row.user_id) ?? 0) + 1);
  }

  const topUserIds = [...countByUser.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([userId]) => userId);

  if (topUserIds.length === 0) return [];

  const { data: profiles } = await supabase
    .from("profiles")
    .select("id, username, avatar_url, xp")
    .in("id", topUserIds);

  if (!profiles?.length) return [];

  const planters = await Promise.all(
    profiles.map(async (profile) => {
      const treesPlanted = countByUser.get(profile.id) ?? 0;

      const { data: userBadge } = await supabase
        .from("user_badges")
        .select("badges(icon, title)")
        .eq("user_id", profile.id)
        .order("earned_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      const badge = userBadge?.badges as { icon?: string; title?: string } | null;
      const badgeLabel = badge
        ? `${badge.icon ?? "🌱"} ${badge.title ?? "Planter"}`
        : "🌱 Community Planter";

      return {
        id: profile.id,
        username: profile.username,
        avatar_url: profile.avatar_url,
        xp: profile.xp,
        treesPlanted,
        stories: treesPlanted,
        badgeLabel,
      };
    })
  );

  return planters.sort(
    (a, b) => b.treesPlanted - a.treesPlanted || b.xp - a.xp
  );
}
