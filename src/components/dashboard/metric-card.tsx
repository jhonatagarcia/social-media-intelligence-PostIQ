import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import type { MetricCardData } from "@/types";

export function MetricCard({ label, value, delta, trend }: MetricCardData) {
  const positive = trend === "up";
  const TrendIcon = positive ? ArrowUpRight : ArrowDownRight;

  return (
    <article className="panel p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <div className="mt-5 flex items-end justify-between gap-3">
        <div>
          <p className="text-3xl font-semibold tracking-tight text-ink-950">
            {value}
          </p>
          <p
            className={`mt-3 flex items-center gap-1 text-sm ${
              positive ? "text-signal-700" : "text-orange-700"
            }`}
          >
            <TrendIcon className="h-4 w-4" />
            {delta}
          </p>
        </div>
      </div>
    </article>
  );
}
