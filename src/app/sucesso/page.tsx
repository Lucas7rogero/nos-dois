"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Check, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { RetrospectiveViewer } from "@/components/retrospective/RetrospectiveViewer";
import type { Retrospective } from "@/lib/types";
import { useCreateStore } from "@/lib/store";

function SuccessContent() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug");
  const [data, setData] = useState<Retrospective | null>(null);
  const [showRetro, setShowRetro] = useState(false);
  const reset = useCreateStore((s) => s.reset);

  useEffect(() => {
    if (!slug) return;
    fetch(`/api/retrospectives?slug=${slug}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.slug) setData(d);
      })
      .catch(console.error);
  }, [slug]);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/r/${slug}`
      : `/r/${slug}`;

  if (showRetro && data) {
    return (
      <RetrospectiveViewer data={data} shareUrl={shareUrl} showShare />
    );
  }

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center mb-6"
      >
        <Check className="w-10 h-10 text-white" strokeWidth={3} />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-3xl font-bold mb-2"
      >
        Pronto! 💕
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-white/60 mb-8 leading-relaxed"
      >
        Sua retrospectiva foi gerada com sucesso. Compartilhe com quem você ama.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full max-w-sm space-y-3"
      >
        <Button onClick={() => setShowRetro(true)}>
          Ver retrospectiva
          <ExternalLink className="w-5 h-5" />
        </Button>

        {slug && (
          <Link href={`/r/${slug}`} className="block">
            <Button variant="secondary">Abrir link privado</Button>
          </Link>
        )}

        <button
          onClick={() => {
            reset();
            window.location.href = "/criar";
          }}
          className="text-sm text-white/40 mt-4"
        >
          Criar outra retrospectiva
        </button>
      </motion.div>
    </div>
  );
}

export default function SucessoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-rose-500/30 border-t-rose-500 rounded-full animate-spin" />
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
