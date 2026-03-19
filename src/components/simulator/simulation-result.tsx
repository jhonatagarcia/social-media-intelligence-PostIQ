import { Badge } from "@/components/ui/badge";
import { predictionSummary, recommendations } from "@/lib/mocks/dashboard";

export function SimulationResult() {
  return (
    <div className="panel p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-signal-700">
            Resultado da simulação
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-ink-950">
            Potencial forte para distribuição orgânica
          </h3>
        </div>
        <Badge tone="success">Score {predictionSummary.score}</Badge>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-slate-50 p-5">
          <p className="text-sm text-slate-500">Alcance previsto</p>
          <p className="mt-2 text-2xl font-semibold text-ink-950">
            {predictionSummary.expectedReach}
          </p>
        </div>
        <div className="rounded-3xl bg-slate-50 p-5">
          <p className="text-sm text-slate-500">Engajamento esperado</p>
          <p className="mt-2 text-2xl font-semibold text-ink-950">
            {predictionSummary.expectedEngagement}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {recommendations.map((item) => (
          <div key={item.id} className="rounded-2xl border border-slate-200 p-4">
            <p className="font-semibold text-ink-950">{item.title}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
