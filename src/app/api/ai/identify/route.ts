import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { imageUrl } = await request.json();

    if (!imageUrl) {
      return NextResponse.json({ error: "Image URL required" }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;

    // Mock response if no real API key is configured
    if (!apiKey || apiKey === "dummy") {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return NextResponse.json({
        treeType: "Neem",
        description: "A medicinal tree widely grown in India. Known for its air-purifying properties and natural cooling effect.",
      });
    }

    // Call real OpenAI Vision API
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Identify this tree. Return a JSON object with two fields: 'treeType' (a short common name string like 'Banyan' or 'Neem') and 'description' (a 2-3 sentence engaging description about the tree). Return strictly JSON without markdown formatting.",
              },
              {
                type: "image_url",
                image_url: { url: imageUrl },
              },
            ],
          },
        ],
        max_tokens: 150,
      }),
    });

    if (!response.ok) {
      throw new Error("OpenAI API error");
    }

    const data = await response.json();
    let resultText = data.choices[0].message.content.trim();
    
    // Strip markdown formatting if present
    if (resultText.startsWith("```json")) {
      resultText = resultText.replace(/^```json\n|\n```$/g, "");
    }

    const parsed = JSON.parse(resultText);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("AI Identify Error:", error);
    return NextResponse.json({ error: "Failed to identify tree" }, { status: 500 });
  }
}
