import { NextRequest, NextResponse } from "next/server";
import { getPaymentProvider } from "@/lib/payment";
import {
  getRetrospectiveBySlug,
  saveRetrospectivePaid,
} from "@/lib/storage";
import { generateNarrativeWithGemini } from "@/lib/gemini";

/**
 * Confirma pagamento e desbloqueia retrospectiva (paid: true).
 * Em produção: chamado pelo webhook do Stripe/Asaas, não pelo cliente.
 */
export async function POST(request: NextRequest) {
  try {
    const { slug, sessionId } = await request.json();

    if (!slug || !sessionId) {
      return NextResponse.json(
        { error: "slug e sessionId obrigatórios" },
        { status: 400 }
      );
    }

    const retro = await getRetrospectiveBySlug(slug);
    if (!retro) {
      return NextResponse.json({ error: "Não encontrada" }, { status: 404 });
    }

    if (retro.paid) {
      return NextResponse.json({ success: true, slug, alreadyPaid: true });
    }

    const provider = getPaymentProvider();
    const verified = await provider.verifyPayment(sessionId);

    if (!verified) {
      return NextResponse.json({ error: "Pagamento não confirmado" }, { status: 402 });
    }

    const generated = await generateNarrativeWithGemini(
      retro.basics,
      retro.story,
      retro.personality
    );

    await saveRetrospectivePaid(
      { ...retro, paid: true, generated },
      sessionId,
      "mock"
    );

    return NextResponse.json({
      success: true,
      slug,
      url: `/r/${slug}`,
    });
  } catch (error) {
    console.error("[payment/confirm]", error);
    return NextResponse.json({ error: "Erro ao confirmar" }, { status: 500 });
  }
}
