"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { ProgressBar } from "./ProgressBar";
import { cn } from "@/lib/utils";

interface StepLayoutProps {
  progress: number;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  onBack?: () => void;
  footer?: React.ReactNode;
  preview?: React.ReactNode;
}

export function StepLayout({
  progress,
  title,
  subtitle,
  children,
  onBack,
  footer,
  preview,
}: StepLayoutProps) {
  return (
    <div className="flex flex-col min-h-dvh">
      <header
        className="sticky top-0 z-50 px-4 pt-[calc(12px+var(--safe-top))] pb-3 glass-strong"
        style={{ paddingTop: "calc(12px + var(--safe-top))" }}
      >
        <div className="flex items-center gap-3 mb-3">
          {onBack && (
            <button
              onClick={onBack}
              className="w-10 h-10 rounded-full glass flex items-center justify-center shrink-0"
              aria-label="Voltar"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          <div className="flex-1">
            <ProgressBar progress={progress} />
          </div>
          <span className="text-xs text-white/50 font-medium tabular-nums w-10 text-right">
            {progress}%
          </span>
        </div>
      </header>

      <div className={cn("flex-1 flex flex-col", preview && "lg:flex-row")}>
        <main className="flex-1 px-4 pb-4 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={title}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="pt-4"
            >
              <h1 className="text-2xl font-bold leading-tight mb-2">{title}</h1>
              {subtitle && (
                <p className="text-white/55 text-base mb-6 leading-relaxed">
                  {subtitle}
                </p>
              )}
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        {preview && (
          <aside className="hidden lg:block w-80 border-l border-white/10 p-4 sticky top-20 h-[calc(100dvh-80px)] overflow-y-auto no-scrollbar">
            {preview}
          </aside>
        )}
      </div>

      {footer && (
        <footer
          className="sticky bottom-0 px-4 pt-3 pb-[calc(16px+var(--safe-bottom))] glass-strong"
          style={{ paddingBottom: "calc(16px + var(--safe-bottom))" }}
        >
          {footer}
        </footer>
      )}
    </div>
  );
}
