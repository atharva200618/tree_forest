import type { Story, StoryInsert } from "@/types/database";
import { createClient } from "@/lib/supabase/server";

const STORY_SELECT = `
  *,
  profiles:user_id (id, username, avatar_url, location, xp, streak)
`;

export async function getStories({
  page = 1,
  limit = 12,
  status = "approved",
  userId,
  featured,
  treeType,
}: {
  page?: number;
  limit?: number;
  status?: string;
  userId?: string;
  featured?: boolean;
  treeType?: string;
} = {}) {
  const supabase = await createClient();
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let query = supabase
    .from("stories")
    .select(STORY_SELECT, { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);

  if (status && status.length > 0) query = query.eq("status", status);
  if (userId) query = query.eq("user_id", userId);
  if (featured) query = query.eq("featured", true);
  if (treeType) query = query.ilike("tree_type", `%${treeType}%`);

  const { data, error, count } = await query;
  if (error) throw error;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let stories = (data ?? []) as Story[];

  if (user && stories.length > 0) {
    const { data: likes } = await supabase
      .from("likes")
      .select("story_id")
      .eq("user_id", user.id)
      .in(
        "story_id",
        stories.map((s) => s.id)
      );

    const likedSet = new Set(likes?.map((l) => l.story_id) ?? []);
    stories = stories.map((s) => ({ ...s, liked_by_me: likedSet.has(s.id) }));
  }

  return {
    stories,
    total: count ?? 0,
    hasMore: (count ?? 0) > to + 1,
  };
}

export async function getStoryById(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("stories")
    .select(STORY_SELECT)
    .eq("id", id)
    .single();

  if (error) throw error;
  return data as Story;
}

export async function createStory(userId: string, payload: StoryInsert) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("stories")
    .insert({ ...payload, user_id: userId, status: "pending" })
    .select(STORY_SELECT)
    .single();

  if (error) throw error;
  return data as Story;
}

export async function getMapStories() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("stories")
    .select(
      `id, title, tree_type, latitude, longitude, location_label, image_url, created_at,
       profiles:user_id (username, avatar_url)`
    )
    .eq("status", "approved")
    .not("latitude", "is", null)
    .not("longitude", "is", null);

  if (error) throw error;
  return data ?? [];
}
