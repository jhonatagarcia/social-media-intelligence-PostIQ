import { Bell, Search } from "lucide-react";

import { Input } from "@/components/ui/input";

export function Topbar() {
  return (
    <div className="panel flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm text-slate-500">Bom trabalho, Jhonata</p>
        <h2 className="text-xl font-semibold text-ink-950">
          Sua inteligência operacional de conteúdo
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input className="w-72 pl-10" placeholder="Buscar campanhas, posts ou contas" />
        </div>
        <button className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 hover:text-ink-950">
          <Bell className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
