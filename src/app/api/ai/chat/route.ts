import { NextResponse } from "next/server";
import { getOpenAI, FOREST_AI_SYSTEM } from "@/lib/openai";
import { z } from "zod";

const schema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string(),
    })
  ),
});

export async function POST(request: Request) {
  try {
    const openai = getOpenAI();
    if (!openai) {
      return NextResponse.json({
        message:
          "Forest Guide is in demo mode. For Rajasthan, Neem and Peepal thrive with deep watering twice weekly in summer. Connect OPENAI_API_KEY for full AI responses.",
      });
    }

    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid messages" }, { status: 400 });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: FOREST_AI_SYSTEM },
        ...parsed.data.messages.map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const message =
      completion.choices[0]?.message?.content ??
      "I could not generate a response. Please try again.";

    return NextResponse.json({ message });
  } catch (error) {
    console.error("AI chat error:", error);
    return NextResponse.json(
      { message: "Forest Guide is resting. Please try again shortly." },
      { status: 200 }
    );
  }
}
