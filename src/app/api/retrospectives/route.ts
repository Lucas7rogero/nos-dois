import { NextRequest, NextResponse } from "next/server";
import { saveRetrospective, getRetrospectiveBySlug } from "@/lib/storage";
import { generateNarrative } from "@/lib/narrative";
import type { Retrospective } from "@/lib/types";
import { nanoid } from "nanoid";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const id = body.id || nanoid(12);
    const slug = body.slug || `casal-${id.slice(0, 8)}`;

    const generated =
      body.generated ||
      generateNarrative(body.basics, body.story, body.personality);

    const retro: Retrospective = {
      id,
      slug,
      createdAt: new Date().toISOString(),
      paid: true,
      basics: body.basics,
      story: body.story,
      personality: body.personality,
      photos: body.photos || [],
      generated,
    };

    saveRetrospective(retro);

    // Simulate payment delay for realism
    await new Promise((r) => setTimeout(r, 800));

    return NextResponse.json({
      success: true,
      slug: retro.slug,
      id: retro.id,
      url: `/r/${retro.slug}`,
    });
  } catch (error) {
    console.error("Save retrospective error:", error);
    return NextResponse.json(
      { error: "Failed to save" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ error: "slug required" }, { status: 400 });
  }

  const retro = getRetrospectiveBySlug(slug);
  if (!retro) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(retro);
}
