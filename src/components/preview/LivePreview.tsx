"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCreateStore } from "@/lib/store";
import { getTimeTogether } from "@/lib/utils";
import { Heart, Sparkles } from "lucide-react";

export function LivePreview({ compact = false }: { compact?: boolean }) {
  const { basics, photos, generated } = useCreateStore();
  const time = getTimeTogether(basics.relationshipDate);
  const name1 = basics.nickname1 || basics.partner1Name || "Você";
  const name2 = basics.nickname2 || basics.partner2Name || "Amor";

  if (!basics.partner1Name && !basics.partner2Name && photos.length === 0) {
    return (
      <div className={`glass rounded-3xl p-4 ${compact ? "" : "mx-4 mb-4"}`}>
        <p className="text-white/40 text-sm text-center py-6">
          Sua retrospectiva aparece aqui em tempo real ✨
        </p>
      </div>
    );
  }

  return (
    <motion.div
      layout
      className={`glass rounded-3xl overflow-hidden ${compact ? "" : "mx-4 mb-4"}`}
    >
      <div className="relative h-32 bg-gradient-to-br from-rose-500/30 via-pink-500/20 to-purple-600/30 flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent)]" />
        <div className="text-center z-10 px-4">
          <p className="text-xs text-white/60 uppercase tracking-widest mb-1">
            Nós Dois
          </p>
          <h3 className="text-xl font-bold gradient-text">
            {name1} & {name2}
          </h3>
          {time.totalDays > 0 && (
            <p className="text-xs text-white/50 mt-1">
              {time.totalDays} dias juntos
            </p>
          )}
        </div>
        <Heart className="absolute bottom-3 right-3 w-5 h-5 text-rose-400/50" />
      </div>

      {photos.length > 0 && (
        <div className="flex gap-1.5 p-2 overflow-x-auto no-scrollbar">
          <AnimatePresence>
            {photos.slice(0, 5).map((photo, i) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-14 h-14 rounded-xl overflow-hidden shrink-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.url}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </AnimatePresence>
          {photos.length > 5 && (
            <div className="w-14 h-14 rounded-xl glass flex items-center justify-center text-xs text-white/50 shrink-0">
              +{photos.length - 5}
            </div>
          )}
        </div>
      )}

      {generated && (
        <div className="p-3 space-y-2 border-t border-white/5">
          {generated.chapters.slice(0, 1).map((ch) => (
            <div key={ch.title}>
              <p className="text-xs font-semibold text-rose-300/80 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {ch.title}
              </p>
              <p className="text-xs text-white/50 line-clamp-2 mt-0.5 leading-relaxed">
                {ch.content}
              </p>
            </div>
          ))}
          {generated.stats.slice(0, 2).map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-between text-xs"
            >
              <span className="text-white/40">{stat.label}</span>
              <span className="text-white/70 font-medium">
                {stat.emoji} {stat.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
