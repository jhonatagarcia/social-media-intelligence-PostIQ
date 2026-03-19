import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="page-shell">
      <div className="panel overflow-hidden bg-halo p-6 sm:p-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-6">
            <Logo />
            <div className="space-y-4">
              <p className="inline-flex items-center gap-2 rounded-full bg-signal-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-signal-700">
                <Sparkles className="h-4 w-4" />
                SaaS de inteligência para criadores
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-ink-950 sm:text-6xl">
                Entenda, preveja e escale a performance do seu conteúdo.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Consolide métricas de redes sociais, receba recomendações de IA e
                simule resultados antes de publicar.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/register">
              <Button iconLeft={<ArrowRight className="h-4 w-4" />}>
                Criar conta
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="ghost">Ver dashboard</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
