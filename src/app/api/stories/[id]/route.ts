import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getStoryById } from "@/services/stories.service";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const story = await getStoryById(id);
    return NextResponse.json({ story });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { status, featured } = body;

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    const isMod = profile?.role === "admin" || profile?.role === "moderator";

    if (status && !isMod) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { data, error } = await supabase
      .from("stories")
      .update({
        ...(status ? { status } : {}),
        ...(featured !== undefined ? { featured } : {}),
      })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ story: data });
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
