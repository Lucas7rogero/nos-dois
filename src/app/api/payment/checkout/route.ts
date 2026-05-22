import { NextRequest, NextResponse } from "next/server";
import { getPaymentProvider } from "@/lib/payment";
import { getRetrospectiveBySlug, createPaymentSessionRecord } from "@/lib/storage";
import { PRICE_BRL } from "@/lib/types";

/**
 * Cria sessão de pagamento para uma retrospectiva já salva (paid: false).
 */
export async function POST(request: NextRequest) {
  try {
    const { slug, method = "pix" } = await request.json();

    if (!slug) {
      return NextResponse.json({ error: "slug obrigatório" }, { status: 400 });
    }

    const retro = await getRetrospectiveBySlug(slug);
    if (!retro) {
      return NextResponse.json({ error: "Retrospectiva não encontrada" }, { status: 404 });
    }

    if (retro.paid) {
      return NextResponse.json({ error: "Já está paga" }, { status: 400 });
    }

    const provider = getPaymentProvider();
    const amountCents = Math.round(PRICE_BRL * 100);
    const paymentMethod = method === "card" ? "card" : "pix";

    const session = await provider.createCheckout({
      slug,
      amountCents,
      method: paymentMethod,
    });

    await createPaymentSessionRecord({
      slug,
      sessionId: session.sessionId,
      method: paymentMethod,
      amountCents,
      provider: "mock",
    });

    return NextResponse.json({
      sessionId: session.sessionId,
      checkoutUrl: session.checkoutUrl,
      pixCopyPaste: session.pixCopyPaste,
      expiresAt: session.expiresAt,
    });
  } catch (error) {
    console.error("[payment/checkout]", error);
    return NextResponse.json({ error: "Erro ao criar pagamento" }, { status: 500 });
  }
}
