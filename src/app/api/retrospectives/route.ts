import { NextRequest, NextResponse } from "next/server";
import { saveRetrospective, getRetrospectiveBySlug } from "@/lib/storage";
import { generateNarrative } from "@/lib/narrative";
import type { Retrospective } from "@/lib/types";
import { nanoid } from "nanoid";

/**
 * Salva retrospectiva como rascunho (paid: false).
 * O desbloqueio (QR + link completo) só ocorre em POST /api/payment/confirm.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const id = body.id || nanoid(12);
    const slug = body.slug || `casal-${id.slice(0, 8)}`;

    const existing = await getRetrospectiveBySlug(slug);

    const generated =
      body.generated ||
      existing?.generated ||
      generateNarrative(body.basics, body.story, body.personality);

    const retro: Retrospective = {
      id,
      slug,
      createdAt: existing?.createdAt || new Date().toISOString(),
      paid: false,
      basics: body.basics,
      story: body.story,
      personality: body.personality,
      photos: body.photos || [],
      generated,
    };

    await saveRetrospective(retro);

    return NextResponse.json({
      success: true,
      slug: retro.slug,
      id: retro.id,
      paid: false,
      previewUrl: `/r/${retro.slug}`,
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

  const retro = await getRetrospectiveBySlug(slug);
  if (!retro) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (!retro.paid) {
    return NextResponse.json({
      slug: retro.slug,
      paid: false,
      basics: {
        partner1Name: retro.basics.partner1Name,
        partner2Name: retro.basics.partner2Name,
        nickname1: retro.basics.nickname1,
        nickname2: retro.basics.nickname2,
      },
      generated: retro.generated
        ? {
            coverTitle: retro.generated.coverTitle,
            subtitle: retro.generated.subtitle,
          }
        : undefined,
    });
  }

  return NextResponse.json(retro);
}
