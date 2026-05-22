"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
}

export function Button({
  variant = "primary",
  size = "lg",
  loading,
  className,
  children,
  disabled,
  onClick,
  type = "button",
}: ButtonProps) {
  const sizes = {
    sm: "h-10 px-4 text-sm rounded-xl",
    md: "h-12 px-6 text-base rounded-2xl",
    lg: "h-14 px-8 text-base font-semibold rounded-2xl",
  };

  const variants = {
    primary: "btn-primary text-white",
    secondary: "glass text-white hover:bg-white/10",
    ghost: "bg-transparent text-white/80 hover:text-white",
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
      className={cn(
        "w-full flex items-center justify-center gap-2 transition-opacity",
        sizes[size],
        variants[variant],
        (disabled || loading) && "opacity-50 cursor-not-allowed",
        className
      )}
      disabled={disabled || loading}
    >
      {loading ? (
        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : (
        children
      )}
    </motion.button>
  );
}
