import { ArrowRight, BarChart3, Brain, Link2 } from "lucide-react";

import { Hero } from "@/components/marketing/hero";
import { Button } from "@/components/ui/button";

const highlights = [
  {
    icon: Link2,
    title: "Conecte múltiplas redes",
    description:
      "Centralize Instagram, TikTok, YouTube e X com uma camada unificada para análise."
  },
  {
    icon: BarChart3,
    title: "Monitore a operação",
    description:
      "Acompanhe desempenho, crescimento e consistência com visão executiva."
  },
  {
    icon: Brain,
    title: "Antecipe resultados",
    description:
      "Use modelos preditivos para decidir o que publicar, quando publicar e onde apostar."
  }
];

export default function HomePage() {
  return (
    <div className="pb-12">
      <Hero />

      <section className="page-shell pt-0">
        <div className="grid gap-4 lg:grid-cols-3">
          {highlights.map(({ icon: Icon, title, description }) => (
            <article key={title} className="panel p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-signal-100 text-signal-700">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-xl font-semibold text-ink-950">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
            </article>
          ))}
        </div>

        <div className="panel mt-6 flex flex-col gap-6 p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-signal-700">
              Pronto para virar produto real
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink-950">
              Frontend preparado para backend NestJS, multi-tenant e camadas de IA.
            </h2>
          </div>
          <Button iconLeft={<ArrowRight className="h-4 w-4" />}>
            Começar onboarding
          </Button>
        </div>
      </section>
    </div>
  );
}
