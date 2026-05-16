import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim();

  if (!q || q.length < 2) {
    return NextResponse.json({ users: [], stories: [], treeTypes: [] });
  }

  const supabase = await createClient();

  const [users, stories] = await Promise.all([
    supabase
      .from("profiles")
      .select("id, username, avatar_url, location")
      .ilike("username", `%${q}%`)
      .limit(8),
    supabase
      .from("stories")
      .select(
        "id, title, tree_type, image_url, location_label, profiles:user_id(username)"
      )
      .eq("status", "approved")
      .or(`title.ilike.%${q}%,description.ilike.%${q}%,tree_type.ilike.%${q}%,location_label.ilike.%${q}%`)
      .limit(12),
  ]);

  const treeTypes = [
    ...new Set((stories.data ?? []).map((s) => s.tree_type)),
  ].slice(0, 5);

  return NextResponse.json({
    users: users.data ?? [],
    stories: stories.data ?? [],
    treeTypes,
  });
}
