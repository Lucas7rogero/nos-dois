/**
 * Camada de pagamento — troque o provider sem mudar o fluxo do app.
 *
 * Hoje: MockProvider (desenvolvimento)
 * Produção recomendada: Stripe (PIX + cartão no Brasil, webhooks estáveis)
 * Alternativa BR: Asaas, AbacatePay — geralmente menos dor de cabeça que Mercado Pago
 */

export interface CheckoutSession {
  sessionId: string;
  /** URL para redirecionar (Stripe Checkout, etc.) — null no mock PIX inline */
  checkoutUrl: string | null;
  /** Código PIX copia-e-cola — preenchido quando provider suportar */
  pixCopyPaste?: string;
  expiresAt: string;
}

export interface PaymentProvider {
  createCheckout(params: {
    slug: string;
    amountCents: number;
    method: "pix" | "card";
  }): Promise<CheckoutSession>;

  /** Valida se o pagamento foi confirmado (webhook ou polling) */
  verifyPayment(sessionId: string): Promise<boolean>;
}

/** Mock: confirma pagamento imediatamente — só para dev/MVP */
class MockPaymentProvider implements PaymentProvider {
  private confirmed = new Set<string>();

  async createCheckout(params: {
    slug: string;
    amountCents: number;
    method: "pix" | "card";
  }): Promise<CheckoutSession> {
    const sessionId = `mock_${params.slug}_${Date.now()}`;
    // No mock, marcamos como confirmável após create (simula PIX instantâneo)
    this.confirmed.add(sessionId);
    return {
      sessionId,
      checkoutUrl: null,
      pixCopyPaste: undefined,
      expiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
    };
  }

  async verifyPayment(sessionId: string): Promise<boolean> {
    return this.confirmed.has(sessionId);
  }
}

let provider: PaymentProvider | null = null;

export function getPaymentProvider(): PaymentProvider {
  if (!provider) {
    // Futuro: if (process.env.STRIPE_SECRET_KEY) return new StripeProvider()
    provider = new MockPaymentProvider();
  }
  return provider;
}
