"use client";

import type { FormEvent } from "react";
import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function SimulatorForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <form className="panel p-6" onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Plataforma</label>
          <Input placeholder="Instagram, TikTok, YouTube..." />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Formato do conteúdo
          </label>
          <Input placeholder="Reel, Shorts, Carrossel, Thread..." />
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <label className="text-sm font-medium text-slate-700">Tema</label>
        <Input placeholder="Ex.: tutorial sobre storytelling para Reels" />
      </div>

      <div className="mt-4 space-y-2">
        <label className="text-sm font-medium text-slate-700">Roteiro ou legenda</label>
        <Textarea placeholder="Descreva a ideia do post, CTA, hook inicial e proposta de valor." />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button iconLeft={<Sparkles className="h-4 w-4" />} type="submit">
          Simular performance
        </Button>
        <Button type="button" variant="ghost">
          Limpar campos
        </Button>
      </div>
    </form>
  );
}
