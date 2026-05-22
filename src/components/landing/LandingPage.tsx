"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Heart,
  QrCode,
  Sparkles,
  Star,
  ChevronRight,
  Users,
  Share2,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Marina & Pedro",
    text: "Ele chorou quando viu. Melhor presente que já dei.",
    stars: 5,
  },
  {
    name: "Julia & Lucas",
    text: "Parecia um filme da nossa história. Compartilhamos com a família inteira.",
    stars: 5,
  },
  {
    name: "Ana & Rafael",
    text: "Fiz em 10 minutos no celular. Ficou lindo demais.",
    stars: 5,
  },
];

function AnimatedCounter() {
  const [count, setCount] = useState(12847);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((c) => c + Math.floor(Math.random() * 3));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="tabular-nums font-bold gradient-text">
      {count.toLocaleString("pt-BR")}
    </span>
  );
}

export function LandingPage() {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 200], [1, 0.3]);

  return (
    <div className="min-h-dvh overflow-x-hidden">
      {/* Hero */}
      <section className="relative px-4 pt-[calc(24px+var(--safe-top))] pb-8 min-h-[90dvh] flex flex-col">
        <motion.div style={{ opacity: heroOpacity }} className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-500 to-purple-600 flex items-center justify-center">
              <Heart className="w-4 h-4 text-white fill-white" />
            </div>
            <span className="font-semibold text-lg">Nós Dois</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold leading-[1.1] mb-4"
          >
            Transforme a história de vocês em uma{" "}
            <span className="gradient-text">lembrança eterna</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg leading-relaxed mb-6"
          >
            Crie uma retrospectiva personalizada do casal com fotos, momentos
            especiais e uma narrativa emocionante gerada por IA.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-2 text-sm text-white/50 mb-8"
          >
            <Users className="w-4 h-4" />
            <span>
              <AnimatedCounter /> casais já criaram a retrospectiva
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Link href="/criar">
              <Button size="lg">
                Criar nossa retrospectiva
                <ChevronRight className="w-5 h-5" />
              </Button>
            </Link>
            <p className="text-center text-xs text-white/40 mt-3">
              Grátis para criar · Pague só no final · R$ 9,90
            </p>
          </motion.div>
        </motion.div>

        {/* Phone mockup preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-8 relative"
        >
          <div className="glass-strong rounded-[2rem] p-4 float-animation">
            <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-rose-900/40 via-purple-900/30 to-black aspect-[9/14] relative">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(244,63,94,0.3),transparent_60%)]" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <p className="text-xs text-white/50 uppercase tracking-widest mb-2">
                  Retrospectiva 2025
                </p>
                <h3 className="text-2xl font-bold gradient-text mb-1">
                  Ana & Lucas
                </h3>
                <p className="text-sm text-white/50 mb-6">847 dias juntos</p>
                <div className="grid grid-cols-3 gap-2 w-full mb-4">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className="aspect-square rounded-lg bg-white/10 skeleton"
                    />
                  ))}
                </div>
                <div className="glass rounded-xl p-3 w-full text-left">
                  <p className="text-xs text-rose-300 mb-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Capítulo 1
                  </p>
                  <p className="text-xs text-white/60 line-clamp-2">
                    Entre conversas aleatórias e saudades inesperadas, vocês
                    transformaram pequenos detalhes em uma história única...
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -right-2 top-1/4 glass rounded-2xl p-3 shadow-xl">
            <QrCode className="w-8 h-8 text-rose-400" />
            <p className="text-[10px] text-white/50 mt-1">QR Code</p>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="px-4 py-12 space-y-4">
        <h2 className="text-xl font-bold text-center mb-6">
          Tudo que vocês precisam
        </h2>
        {[
          {
            icon: Sparkles,
            title: "Narrativa com IA",
            desc: "Suas respostas viram capítulos emocionantes e frases compartilháveis.",
          },
          {
            icon: Clock,
            title: "Timeline animada",
            desc: "Contador de tempo juntos, marcos e momentos em ordem cronológica.",
          },
          {
            icon: QrCode,
            title: "Link + QR Code",
            desc: "Compartilhe no WhatsApp com preview lindo e QR para imprimir.",
          },
          {
            icon: Share2,
            title: "Feito pra viralizar",
            desc: "Design vertical estilo Stories, perfeito para TikTok e Reels.",
          },
        ].map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-4 flex gap-4 items-start"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500/20 to-purple-500/20 flex items-center justify-center shrink-0">
              <item.icon className="w-6 h-6 text-rose-400" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">{item.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Stats preview */}
      <section className="px-4 py-8">
        <div className="glass-strong rounded-3xl p-6">
          <p className="text-center text-sm text-white/50 mb-4">
            Estatísticas estilo Wrapped
          </p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { emoji: "💕", value: "97%", label: "Discussões viraram abraço" },
              { emoji: "📱", value: "Lucas", label: "Manda mais reels" },
              { emoji: "🎬", value: "Ana", label: "Escolhe o filme" },
              { emoji: "⏰", value: "847", label: "Dias de amor" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass rounded-2xl p-4 text-center"
              >
                <span className="text-2xl">{stat.emoji}</span>
                <p className="text-xl font-bold mt-1 gradient-text">
                  {stat.value}
                </p>
                <p className="text-xs text-white/40 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-8">
        <h2 className="text-xl font-bold text-center mb-6">
          Casais que já emocionaram
        </h2>
        <div className="space-y-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-4"
            >
              <div className="flex gap-1 mb-2">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>
              <p className="text-sm text-white/80 mb-2">&ldquo;{t.text}&rdquo;</p>
              <p className="text-xs text-white/40">{t.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 py-12 pb-[calc(32px+var(--safe-bottom))]">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold mb-2">
            Pronto para surpreender?
          </h2>
          <p className="text-white/50">
            Leva menos de 10 minutos. O presente de uma vida.
          </p>
        </div>
        <Link href="/criar">
          <Button size="lg">
            Criar nossa retrospectiva
            <Heart className="w-5 h-5 fill-white" />
          </Button>
        </Link>
      </section>
    </div>
  );
}
