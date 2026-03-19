import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  children: ReactNode;
  tone?: "default" | "success" | "warning";
  className?: string;
}

const toneStyles = {
  default: "bg-slate-100 text-slate-700",
  success: "bg-signal-100 text-signal-700",
  warning: "bg-orange-100 text-orange-700"
};

export function Badge({
  children,
  tone = "default",
  className
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-xs font-semibold",
        toneStyles[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
