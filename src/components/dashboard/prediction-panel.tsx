import { BarChart3, Coins, Eye, Sparkles } from "lucide-react";

import type { PredictionSummary } from "@/types";

interface PredictionPanelProps {
  prediction: PredictionSummary;
}

export function PredictionPanel({ prediction }: PredictionPanelProps) {
  const items = [
    { label: "Alcance previsto", value: prediction.expectedReach, icon: Eye },
    {
      label: "Engajamento estimado",
      value: prediction.expectedEngagement,
      icon: BarChart3
    },
    {
      label: "Monetização",
      value: prediction.monetizationPotential,
      icon: Coins
    },
    {
      label: "Chance de viralização",
      value: prediction.viralityChance,
      icon: Sparkles
    }
  ];

  return (
    <div className="panel overflow-hidden bg-ink-950 text-white">
      <div className="border-b border-white/10 px-6 py-5">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-signal-300">
          IA preditiva
        </p>
        <div className="mt-4 flex items-end justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold">Score preditivo</h3>
            <p className="mt-2 text-sm text-slate-300">
              Modelo combinado de histórico, formato e cadência.
            </p>
          </div>
          <div className="rounded-full bg-white/10 px-5 py-3 text-3xl font-semibold">
            {prediction.score}
          </div>
        </div>
      </div>

      <div className="grid gap-4 p-6 sm:grid-cols-2">
        {items.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-3xl bg-white/5 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white/10 p-2">
                <Icon className="h-5 w-5 text-signal-300" />
              </div>
              <p className="text-sm text-slate-300">{label}</p>
            </div>
            <p className="mt-4 text-lg font-semibold">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
