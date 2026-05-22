import { NextRequest, NextResponse } from "next/server";
import { generateNarrativeWithGemini, isGeminiEnabled } from "@/lib/gemini";
import { generateNarrative } from "@/lib/narrative";

export async function POST(request: NextRequest) {
  try {
    const { basics, story, personality } = await request.json();

    const generated = isGeminiEnabled()
      ? await generateNarrativeWithGemini(basics, story, personality)
      : generateNarrative(basics, story, personality);

    return NextResponse.json({
      generated,
      provider: isGeminiEnabled() ? "gemini" : "template",
    });
  } catch {
    return NextResponse.json(
      { error: "Generation failed" },
      { status: 500 }
    );
  }
}
