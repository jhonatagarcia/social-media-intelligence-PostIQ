import { ArrowRight } from "lucide-react";

import type { Recommendation } from "@/types";

interface RecommendationListProps {
  items: Recommendation[];
}

export function RecommendationList({ items }: RecommendationListProps) {
  return (
    <div className="panel p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-ink-950">
            Recomendações da IA
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Sugestões acionáveis com base no histórico consolidado.
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {items.map((item) => (
          <article
            key={item.id}
            className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <h4 className="text-base font-semibold text-ink-950">{item.title}</h4>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">{item.detail}</p>
            <p className="mt-4 text-sm font-medium text-signal-700">
              {item.impact}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
