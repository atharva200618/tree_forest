import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/types/database";

export async function getProfileByUsername(username: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("username", username)
    .single();

  if (error) throw error;
  return data as Profile;
}

export async function getProfileStats(userId: string) {
  const supabase = await createClient();

  const [stories, badges, updates] = await Promise.all([
    supabase
      .from("stories")
      .select("id", { count: "exact", head: true })
      .eq("user_id", userId)
      .eq("status", "approved"),
    supabase
      .from("user_badges")
      .select("badge_id, badges(*)", { count: "exact" })
      .eq("user_id", userId),
    supabase
      .from("tree_updates")
      .select("id", { count: "exact", head: true })
      .eq("user_id", userId),
  ]);

  return {
    treesPlanted: stories.count ?? 0,
    badgeCount: badges.count ?? 0,
    growthUpdates: updates.count ?? 0,
    badges: badges.data ?? [],
  };
}

export async function getCurrentProfile() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return data as Profile | null;
}
