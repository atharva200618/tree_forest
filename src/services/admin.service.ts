import { createClient, createServiceClient } from "@/lib/supabase/server";

export async function getAdminAnalytics() {
  const supabase = await createServiceClient();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [
    totalStories,
    pendingStories,
    totalUsers,
    todayUploads,
    topTrees,
    recentStories,
  ] = await Promise.all([
    supabase.from("stories").select("id", { count: "exact", head: true }),
    supabase
      .from("stories")
      .select("id", { count: "exact", head: true })
      .eq("status", "pending"),
    supabase.from("profiles").select("id", { count: "exact", head: true }),
    supabase
      .from("stories")
      .select("id", { count: "exact", head: true })
      .gte("created_at", today.toISOString()),
    supabase
      .from("stories")
      .select("tree_type")
      .eq("status", "approved"),
    supabase
      .from("stories")
      .select("*, profiles:user_id(username)")
      .order("created_at", { ascending: false })
      .limit(10),
  ]);

  const treeCounts: Record<string, number> = {};
  (topTrees.data ?? []).forEach((s: { tree_type: string }) => {
    treeCounts[s.tree_type] = (treeCounts[s.tree_type] ?? 0) + 1;
  });

  const sortedTrees = Object.entries(treeCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return {
    totalStories: totalStories.count ?? 0,
    pendingStories: pendingStories.count ?? 0,
    totalUsers: totalUsers.count ?? 0,
    todayUploads: todayUploads.count ?? 0,
    topTrees: sortedTrees,
    recentStories: recentStories.data ?? [],
  };
}

export async function moderateStory(
  storyId: string,
  status: "approved" | "rejected",
  featured?: boolean
) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("stories")
    .update({ status, ...(featured !== undefined ? { featured } : {}) })
    .eq("id", storyId)
    .select()
    .single();

  if (error) throw error;
  return data;
}
