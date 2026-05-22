"use client";

import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className, ...props }: InputProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm text-white/60 font-medium">{label}</label>
      )}
      <input
        className={cn(
          "input-field w-full h-14 px-4 rounded-2xl text-white placeholder:text-white/30 text-base",
          className
        )}
        {...props}
      />
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function Textarea({ label, className, ...props }: TextareaProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm text-white/60 font-medium">{label}</label>
      )}
      <textarea
        className={cn(
          "input-field w-full min-h-[120px] p-4 rounded-2xl text-white placeholder:text-white/30 text-base resize-none",
          className
        )}
        {...props}
      />
    </div>
  );
}
