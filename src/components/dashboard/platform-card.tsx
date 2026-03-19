import { AlertCircle, CheckCircle2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { ConnectedPlatform } from "@/types";

export function PlatformCard({
  name,
  handle,
  followers,
  engagementRate,
  status,
  lastSync
}: ConnectedPlatform) {
  const connected = status === "connected";

  return (
    <article className="panel p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-ink-950">{name}</h3>
          <p className="text-sm text-slate-500">{handle}</p>
        </div>
        <Badge tone={connected ? "success" : "warning"}>
          {connected ? "Conectado" : "Atenção"}
        </Badge>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
            Seguidores
          </p>
          <p className="mt-2 text-2xl font-semibold text-ink-950">{followers}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
            Engajamento
          </p>
          <p className="mt-2 text-2xl font-semibold text-ink-950">
            {engagementRate}
          </p>
        </div>
      </div>

      <p className="mt-6 flex items-center gap-2 text-sm text-slate-500">
        {connected ? (
          <CheckCircle2 className="h-4 w-4 text-signal-700" />
        ) : (
          <AlertCircle className="h-4 w-4 text-orange-600" />
        )}
        {lastSync}
      </p>
    </article>
  );
}
