"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Heart,
  Share2,
  Download,
  MessageCircle,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import type { Retrospective } from "@/lib/types";
import { getTimeTogether, formatDateBR } from "@/lib/utils";
import Link from "next/link";

interface RetrospectiveViewerProps {
  data: Retrospective;
  shareUrl: string;
  showShare?: boolean;
}

export function RetrospectiveViewer({
  data,
  shareUrl,
  showShare = true,
}: RetrospectiveViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: containerRef });
  const [copied, setCopied] = useState(false);
  const time = getTimeTogether(data.basics.relationshipDate);
  const name1 = data.basics.nickname1 || data.basics.partner1Name;
  const name2 = data.basics.nickname2 || data.basics.partner2Name;
  const generated = data.generated;

  const coverScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);
  const coverOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Olha a retrospectiva que eu fiz pra gente 💕\n${shareUrl}`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  const downloadQR = () => {
    const svg = document.getElementById("qr-code");
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const a = document.createElement("a");
      a.download = `nos-dois-${data.slug}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    };
    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  return (
    <div
      ref={containerRef}
      className="min-h-dvh overflow-y-auto no-scrollbar snap-y snap-mandatory"
    >
      {/* Cover */}
      <section className="min-h-dvh snap-start relative flex flex-col items-center justify-center px-6 text-center overflow-hidden">
        <motion.div style={{ scale: coverScale, opacity: coverOpacity }} className="z-10">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-4">
            Nós Dois · Retrospectiva
          </p>
          <h1 className="text-5xl font-bold gradient-text mb-3">
            {generated?.coverTitle || `${name1} & ${name2}`}
          </h1>
          <p className="text-white/60 text-lg">
            {generated?.subtitle || "Nossa história"}
          </p>
          {time.totalDays > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8"
            >
              <p className="text-6xl font-bold tabular-nums">{time.totalDays}</p>
              <p className="text-white/50">dias juntos</p>
            </motion.div>
          )}
        </motion.div>

        {data.photos[0] && (
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={data.photos[0].url}
              alt=""
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-[#07070d]" />
          </div>
        )}

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 text-white/30 text-sm z-10"
        >
          Role para descobrir ↓
        </motion.div>
      </section>

      {/* Timeline / dates */}
      {(data.basics.metDate || data.basics.relationshipDate) && (
        <section className="min-h-[50dvh] snap-start px-6 py-12 flex flex-col justify-center">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-400 fill-rose-400" />
            Nossa linha do tempo
          </h2>
          <div className="space-y-4">
            {data.basics.metDate && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-4 border-l-4 border-rose-500"
              >
                <p className="text-xs text-rose-300 uppercase tracking-wider mb-1">
                  Primeiro encontro
                </p>
                <p className="font-semibold">{formatDateBR(data.basics.metDate)}</p>
              </motion.div>
            )}
            {data.basics.relationshipDate && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="glass rounded-2xl p-4 border-l-4 border-purple-500"
              >
                <p className="text-xs text-purple-300 uppercase tracking-wider mb-1">
                  Começo do namoro
                </p>
                <p className="font-semibold">
                  {formatDateBR(data.basics.relationshipDate)}
                </p>
              </motion.div>
            )}
            {data.basics.city && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="glass rounded-2xl p-4"
              >
                <p className="text-xs text-white/40 uppercase tracking-wider mb-1">
                  Nossa cidade
                </p>
                <p className="font-semibold">{data.basics.city}</p>
              </motion.div>
            )}
          </div>
        </section>
      )}

      {/* Chapters */}
      {generated?.chapters.map((chapter, i) => (
        <section
          key={chapter.title}
          className="min-h-dvh snap-start px-6 py-12 flex flex-col justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs text-rose-300/80 uppercase tracking-widest mb-2 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Capítulo {i + 1}
            </p>
            <h2 className="text-3xl font-bold mb-4">{chapter.title}</h2>
            <p className="text-lg text-white/70 leading-relaxed">
              {chapter.content}
            </p>
          </motion.div>

          {data.photos[i + 1] && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="mt-8 rounded-3xl overflow-hidden aspect-[4/5] max-h-[50dvh]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={data.photos[i + 1].url}
                alt=""
                className="w-full h-full object-cover"
              />
            </motion.div>
          )}
        </section>
      ))}

      {/* Stats Wrapped style */}
      {generated?.stats && (
        <section className="min-h-dvh snap-start px-6 py-12">
          <h2 className="text-3xl font-bold mb-2 text-center">
            Vocês em números
          </h2>
          <p className="text-white/50 text-center mb-8">Wrapped do casal</p>
          <div className="grid grid-cols-1 gap-4">
            {generated.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-strong rounded-3xl p-6 text-center"
                style={{
                  background: `linear-gradient(135deg, rgba(244,63,94,${0.1 + i * 0.02}) 0%, rgba(168,85,247,0.1) 100%)`,
                }}
              >
                <span className="text-4xl">{stat.emoji}</span>
                <p className="text-3xl font-bold mt-2 gradient-text">
                  {stat.value}
                </p>
                <p className="text-white/50 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Photo gallery */}
      {data.photos.length > 0 && (
        <section className="min-h-[80dvh] snap-start px-4 py-12">
          <h2 className="text-2xl font-bold text-center mb-6 px-2">
            Nossos momentos
          </h2>
          <div className="columns-2 gap-2 space-y-2">
            {data.photos.map((photo, i) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="break-inside-avoid rounded-2xl overflow-hidden mb-2"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.url}
                  alt=""
                  className="w-full object-cover"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Quotes */}
      {generated?.shareableQuotes && (
        <section className="min-h-[60dvh] snap-start px-6 py-12 flex flex-col justify-center gap-6">
          {generated.shareableQuotes.map((quote, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-6 text-xl font-medium leading-relaxed italic text-center gradient-text"
            >
              &ldquo;{quote}&rdquo;
            </motion.blockquote>
          ))}
        </section>
      )}

      {/* Final message */}
      <section className="min-h-dvh snap-start px-6 py-12 flex flex-col items-center justify-center text-center">
        <Heart className="w-12 h-12 text-rose-400 fill-rose-400 mb-6 pulse-glow" />
        <p className="text-xl leading-relaxed text-white/80 max-w-sm">
          {generated?.finalMessage ||
            `Essa é a história de ${name1} e ${name2}. Com amor, sempre.`}
        </p>
      </section>

      {/* QR + Share */}
      {showShare && (
        <section className="snap-start px-6 py-12 pb-[calc(32px+var(--safe-bottom))]">
          <div className="glass-strong rounded-3xl p-6 text-center">
            <p className="font-semibold mb-4">Compartilhe essa história</p>
            <div className="bg-white rounded-2xl p-4 inline-block mb-4">
              <QRCodeSVG
                id="qr-code"
                value={shareUrl}
                size={160}
                level="M"
                includeMargin
              />
            </div>
            <p className="text-xs text-white/40 mb-4 break-all">{shareUrl}</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleWhatsApp}
                className="btn-primary h-12 rounded-2xl flex items-center justify-center gap-2 text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </button>
              <button
                onClick={handleCopy}
                className="glass h-12 rounded-2xl flex items-center justify-center gap-2 text-sm font-medium"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                {copied ? "Copiado!" : "Copiar link"}
              </button>
              <button
                onClick={downloadQR}
                className="glass h-12 rounded-2xl flex items-center justify-center gap-2 text-sm font-medium col-span-2"
              >
                <Download className="w-4 h-4" />
                Baixar QR Code
              </button>
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: `${name1} & ${name2} — Nós Dois`,
                      text: "Nossa retrospectiva de casal 💕",
                      url: shareUrl,
                    });
                  }
                }}
                className="glass h-12 rounded-2xl flex items-center justify-center gap-2 text-sm font-medium col-span-2"
              >
                <Share2 className="w-4 h-4" />
                Compartilhar
              </button>
            </div>
          </div>

          <Link
            href="/criar"
            className="block mt-6 text-center text-sm text-rose-400 font-medium"
          >
            Criar outra retrospectiva →
          </Link>
        </section>
      )}
    </div>
  );
}
