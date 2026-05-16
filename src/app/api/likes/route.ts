import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { story_id } = await request.json();
  const { error } = await supabase
    .from("likes")
    .insert({ user_id: user.id, story_id });

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json({ liked: true });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await supabase.from("notifications").insert({
    user_id: user.id,
    type: "like",
    title: "Someone liked your story",
    link: `/feed?story=${story_id}`,
  });

  return NextResponse.json({ liked: true });
}

export async function DELETE(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { story_id } = await request.json();
  const { error } = await supabase
    .from("likes")
    .delete()
    .eq("user_id", user.id)
    .eq("story_id", story_id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ liked: false });
}
