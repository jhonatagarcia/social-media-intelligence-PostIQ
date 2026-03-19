import Link from "next/link";
import type { Route } from "next";
import { BarChart3, Link2, Sparkles, LayoutDashboard } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";

const navItems: Array<{
  href: Route;
  label: string;
  icon: typeof LayoutDashboard;
}> = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/integrations", label: "Integrações", icon: Link2 },
  { href: "/post-simulator", label: "Simulador", icon: Sparkles }
];

interface SidebarProps {
  pathname: string;
}

export function Sidebar({ pathname }: SidebarProps) {
  return (
    <aside className="panel flex h-full flex-col gap-8 p-6">
      <div className="space-y-4">
        <Badge tone="success">Plano Growth</Badge>
        <div>
          <h1 className="text-xl font-semibold text-ink-950">
            Consultor de performance
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Transforme métricas dispersas em decisões objetivas para crescer mais
            rápido.
          </p>
        </div>
      </div>

      <nav className="space-y-2">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                active
                  ? "bg-ink-950 text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-ink-950"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-3xl bg-ink-950 p-5 text-white">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-white/10 p-2">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold">Monitoramento avançado</p>
            <p className="text-xs text-slate-300">
              Modelos preditivos para alcance e monetização.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
