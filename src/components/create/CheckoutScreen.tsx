"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Lock,
  QrCode,
  Clock,
  Shield,
  Share2,
  Sparkles,
  ChevronLeft,
  CreditCard,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCreateStore, ensureRetrospectiveId } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { LivePreview } from "@/components/preview/LivePreview";
import { PRICE_BRL } from "@/lib/types";
import { getTimeTogether } from "@/lib/utils";

interface CheckoutScreenProps {
  previewMode?: boolean;
}

export function CheckoutScreen({ previewMode }: CheckoutScreenProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"pix" | "card">("pix");
  const { basics, generated, prevStep, getProgress } = useCreateStore();
  const time = getTimeTogether(basics.relationshipDate);
  const progress = getProgress();

  const handlePay = async () => {
    setLoading(true);
    ensureRetrospectiveId();
    const state = useCreateStore.getState();
    const slug = state.slug!;

    try {
      // 1) Salva rascunho (paid: false) — retrospectiva existe mas bloqueada
      const saveRes = await fetch("/api/retrospectives", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: state.retrospectiveId,
          slug,
          basics: state.basics,
          story: state.story,
          personality: state.personality,
          photos: state.photos,
          generated: state.generated,
        }),
      });
      if (!saveRes.ok) throw new Error("save");

      // 2) Cria sessão de pagamento (Stripe/Asaas no futuro; mock hoje)
      const checkoutRes = await fetch("/api/payment/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, method: paymentMethod }),
      });
      if (!checkoutRes.ok) throw new Error("checkout");
      const { sessionId } = await checkoutRes.json();

      // 3) Confirma pagamento → paid: true + narrativa Gemini final
      const confirmRes = await fetch("/api/payment/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, sessionId }),
      });
      if (!confirmRes.ok) throw new Error("confirm");

      router.push(`/sucesso?slug=${slug}`);
    } catch {
      alert("Erro ao processar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col">
      {!previewMode && (
        <header className="px-4 pt-[calc(12px+var(--safe-top))] pb-2">
          <button
            onClick={prevStep}
            className="w-10 h-10 rounded-full glass flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </header>
      )}

      <main className="flex-1 px-4 overflow-y-auto pb-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-rose-500 to-purple-600 flex items-center justify-center"
          >
            <Sparkles className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold mb-2">
            Sua retrospectiva está{" "}
            <span className="gradient-text">pronta</span>
          </h1>
          <p className="text-white/55 text-base leading-relaxed">
            Desbloqueie agora seu link privado e o QR Code compartilhável para
            guardar essa história para sempre.
          </p>
        </motion.div>

        {/* Blurred preview */}
        <div className="relative mb-6">
          <div className="blur-md pointer-events-none select-none opacity-80 scale-[0.98]">
            <LivePreview />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="glass-strong rounded-2xl px-6 py-4 flex flex-col items-center gap-2">
              <Lock className="w-6 h-6 text-rose-400" />
              <p className="text-sm font-medium">Preview bloqueado</p>
            </div>
          </div>
        </div>

        {/* Stats teaser */}
        {generated && (
          <div className="grid grid-cols-2 gap-2 mb-6">
            {generated.stats.slice(0, 4).map((stat) => (
              <div key={stat.label} className="glass rounded-2xl p-3 text-center">
                <span className="text-lg">{stat.emoji}</span>
                <p className="text-sm font-bold mt-1">{stat.value}</p>
                <p className="text-[10px] text-white/40">{stat.label}</p>
              </div>
            ))}
          </div>
        )}

        {time.totalDays > 0 && (
          <div className="glass rounded-2xl p-4 text-center mb-6">
            <p className="text-4xl font-bold gradient-text">{time.totalDays}</p>
            <p className="text-sm text-white/50">dias de amor juntos</p>
          </div>
        )}

        {/* QR partial */}
        <div className="glass rounded-2xl p-6 flex items-center gap-4 mb-6 relative overflow-hidden">
          <div className="w-20 h-20 rounded-xl bg-white/10 flex items-center justify-center blur-sm">
            <QrCode className="w-12 h-12 text-white/30" />
          </div>
          <div>
            <p className="font-semibold">QR Code exclusivo</p>
            <p className="text-sm text-white/50">
              Desbloqueie para compartilhar e imprimir
            </p>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/20 to-transparent" />
        </div>

        {/* Trust signals */}
        <div className="space-y-2 mb-6">
          {[
            { icon: Clock, text: "Leva menos de 1 minuto" },
            { icon: Shield, text: "Acesso vitalício ao link" },
            { icon: Share2, text: "Pronto para compartilhar no WhatsApp" },
            { icon: Lock, text: "Link privado exclusivo" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-3 text-sm text-white/60">
              <item.icon className="w-4 h-4 text-rose-400 shrink-0" />
              {item.text}
            </div>
          ))}
        </div>

        {/* Payment method */}
        <div className="mb-4">
          <p className="text-sm text-white/50 mb-3">Forma de pagamento</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setPaymentMethod("pix")}
              className={`p-4 rounded-2xl text-left transition-all ${
                paymentMethod === "pix" ? "btn-primary" : "glass"
              }`}
            >
              <p className="font-semibold">PIX</p>
              <p className="text-xs opacity-70">Aprovação instantânea</p>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod("card")}
              className={`p-4 rounded-2xl text-left transition-all ${
                paymentMethod === "card" ? "btn-primary" : "glass"
              }`}
            >
              <p className="font-semibold flex items-center gap-1">
                <CreditCard className="w-4 h-4" /> Cartão
              </p>
              <p className="text-xs opacity-70">Crédito ou débito</p>
            </button>
          </div>
        </div>

        {/* Price */}
        <div className="text-center mb-2">
          <p className="text-white/50 text-sm line-through">R$ 29,90</p>
          <p className="text-4xl font-bold">
            R$ {PRICE_BRL.toFixed(2).replace(".", ",")}
          </p>
          <p className="text-xs text-white/40 mt-1">pagamento único</p>
        </div>
      </main>

      <footer
        className="sticky bottom-0 px-4 pt-3 pb-[calc(16px+var(--safe-bottom))] glass-strong"
        style={{ paddingBottom: "calc(16px + var(--safe-bottom))" }}
      >
        <Button onClick={handlePay} loading={loading} size="lg">
          Gerar minha retrospectiva
        </Button>
        <p className="text-center text-[10px] text-white/30 mt-2">
          +12.847 casais já criaram · Pagamento seguro
        </p>
      </footer>
    </div>
  );
}
