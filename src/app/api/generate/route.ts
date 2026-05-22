import { NextRequest, NextResponse } from "next/server";
import { generateNarrative } from "@/lib/narrative";

export async function POST(request: NextRequest) {
  try {
    const { basics, story, personality } = await request.json();

    // OpenAI integration placeholder — uses template engine for now
    // Set OPENAI_API_KEY in .env to enable real AI generation
    if (process.env.OPENAI_API_KEY) {
      // Future: call OpenAI API with structured prompt
    }

    const generated = generateNarrative(basics, story, personality);
    return NextResponse.json({ generated });
  } catch {
    return NextResponse.json(
      { error: "Generation failed" },
      { status: 500 }
    );
  }
}
