import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getStories, createStory } from "@/services/stories.service";
import { z } from "zod";

const createSchema = z.object({
  title: z.string().min(3).max(120),
  description: z.string().min(10).max(2000),
  image_url: z.string().url(),
  tree_type: z.string().min(2).max(60),
  latitude: z.number().optional().nullable(),
  longitude: z.number().optional().nullable(),
  location_label: z.string().optional().nullable(),
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Number(searchParams.get("page") ?? 1);
    const limit = Number(searchParams.get("limit") ?? 12);
    const treeType = searchParams.get("treeType") ?? undefined;
    const featured = searchParams.get("featured") === "true";
    const status = searchParams.get("status") ?? "approved";

    const result = await getStories({ page, limit, treeType, featured, status });
    return NextResponse.json(result);
  } catch (error) {
    console.error("Stories GET:", error);
    return NextResponse.json(
      { stories: [], total: 0, hasMore: false },
      { status: 200 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = createSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const story = await createStory(user.id, parsed.data);
    return NextResponse.json({ story }, { status: 201 });
  } catch (error) {
    console.error("Stories POST:", error);
    return NextResponse.json({ error: "Failed to create story" }, { status: 500 });
  }
}
