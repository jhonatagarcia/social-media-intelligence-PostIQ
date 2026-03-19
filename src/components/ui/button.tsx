import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  iconLeft?: ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-ink-950 text-white hover:bg-ink-900 focus-visible:outline-ink-950",
  secondary:
    "bg-signal-100 text-signal-700 hover:bg-signal-300 focus-visible:outline-signal-500",
  ghost:
    "border border-slate-200 bg-white/70 text-slate-700 hover:border-slate-300 hover:bg-white focus-visible:outline-slate-400"
};

export function Button({
  className,
  variant = "primary",
  iconLeft,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        className
      )}
      {...props}
    >
      {iconLeft}
      {children}
    </button>
  );
}
