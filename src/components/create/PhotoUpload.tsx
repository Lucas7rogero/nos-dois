"use client";

import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ImagePlus, X } from "lucide-react";
import { useCreateStore } from "@/lib/store";
import { compressImage } from "@/lib/utils";
import { nanoid } from "nanoid";

export function PhotoUpload() {
  const { photos, addPhotos, removePhoto, reorderPhotos } = useCreateStore();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files) return;
    const remaining = 20 - photos.length;
    const toProcess = Array.from(files).slice(0, remaining);

    const items = await Promise.all(
      toProcess.map(async (file) => ({
        id: nanoid(),
        url: await compressImage(file),
      }))
    );
    addPhotos(items);
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = "";
        }}
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={photos.length >= 20}
        className="w-full h-32 rounded-2xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center gap-2 text-white/50 hover:border-rose-500/50 hover:text-white/70 transition-colors disabled:opacity-40"
      >
        <ImagePlus className="w-8 h-8" />
        <span className="text-sm font-medium">
          {photos.length >= 20
            ? "Limite de 20 fotos atingido"
            : "Toque para adicionar fotos"}
        </span>
        <span className="text-xs">{photos.length}/20 fotos</span>
      </button>

      {photos.length > 0 && (
        <div className="mt-4 space-y-2">
          <AnimatePresence>
            {photos.map((photo, index) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex items-center gap-3 glass rounded-2xl p-2"
              >
                <div className="flex flex-col gap-0.5 shrink-0">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => index > 0 && reorderPhotos(index, index - 1)}
                    className="text-white/30 text-xs disabled:opacity-20"
                    aria-label="Mover para cima"
                  >
                    ▲
                  </button>
                  <button
                    type="button"
                    disabled={index === photos.length - 1}
                    onClick={() =>
                      index < photos.length - 1 &&
                      reorderPhotos(index, index + 1)
                    }
                    className="text-white/30 text-xs disabled:opacity-20"
                    aria-label="Mover para baixo"
                  >
                    ▼
                  </button>
                </div>
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.url}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white/60 truncate">
                    {index === 0 ? "Foto de capa" : "Foto adicionada"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removePhoto(photo.id)}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2 mt-4">
        <AnimatePresence>
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="aspect-square rounded-xl overflow-hidden relative"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.url}
                alt=""
                className="w-full h-full object-cover"
              />
              {i === 0 && (
                <span className="absolute bottom-1 left-1 text-[10px] bg-black/60 px-1.5 py-0.5 rounded-full">
                  Capa
                </span>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
