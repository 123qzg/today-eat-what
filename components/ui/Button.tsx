"use client";

import { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "danger" | "ghost";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: "border border-white/35 bg-brand/60 text-cream shadow-[0_8px_20px_rgba(24,9,5,0.2)] backdrop-blur-xl hover:-translate-y-px hover:bg-brand-soft/70 disabled:bg-ink-faint",
  secondary: "border border-white/25 bg-white/10 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl hover:-translate-y-px hover:border-white/40 hover:bg-white/15 disabled:text-ink-faint",
  danger: "bg-red-50 text-red-700 hover:bg-red-100 disabled:text-red-300",
  ghost: "bg-transparent text-ink-soft hover:bg-tan-soft disabled:text-ink-faint",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`rounded-xl px-5 py-2.5 text-sm font-medium transition-all disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    />
  );
}
