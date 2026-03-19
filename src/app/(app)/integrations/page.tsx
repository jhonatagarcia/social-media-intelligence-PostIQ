"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { getSession } from "@/lib/auth/session";
import {
  fetchInstagramPosts,
  getInstagramAuthUrl,
  type InstagramPost,
  type InstagramPostsResponse
} from "@/lib/api/modules/instagram";

export default function IntegrationsPage() {
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<InstagramPostsResponse | null>(null);

  const statusMessage = useMemo(() => {
    const status = searchParams.get("instagram");
    if (status === "connected") {
      return "Instagram conectado com sucesso.";
    }
    if (status === "error") {
      return searchParams.get("message") ?? "Falha ao conectar Instagram.";
    }
    return null;
  }, [searchParams]);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      setError("Faça login para visualizar integrações.");
      setLoading(false);
      return;
    }

    fetchInstagramPosts(session.accessToken, statusMessage === "Instagram conectado com sucesso.")
      .then((response) => {
        setData(response);
      })
      .catch((requestError: Error) => {
        if (requestError.message.includes("404")) {
          setError("Instagram ainda não conectado.");
          return;
        }
        setError("Não foi possível carregar dados do Instagram.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [statusMessage]);

  async function handleConnectInstagram() {
    const session = getSession();
    if (!session) {
      setError("Faça login para conectar Instagram.");
      return;
    }

    setConnecting(true);
    setError(null);

    try {
      const { authorizeUrl } = await getInstagramAuthUrl(session.accessToken);
      window.location.href = authorizeUrl;
    } catch {
      setError("Não foi possível iniciar autenticação com Instagram.");
      setConnecting(false);
    }
  }

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Integrações"
        title="Conecte e governe suas fontes de dados"
        description="Integração OAuth com Instagram Graph API para ingestão de posts e métricas reais."
      />

      {statusMessage ? (
        <div className="panel border border-slate-200 p-4 text-sm text-slate-700">
          {statusMessage}
        </div>
      ) : null}

      {error ? (
        <div className="panel border border-orange-200 bg-orange-50 p-4 text-sm text-orange-800">
          {error}
        </div>
      ) : null}

      <div className="panel p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-ink-950">Instagram Graph API</h3>
            <p className="text-sm text-slate-500">
              Autorize sua conta e sincronize posts com métricas reais.
            </p>
          </div>
          <Button onClick={handleConnectInstagram} disabled={connecting}>
            {connecting ? "Conectando..." : "Conectar Instagram"}
          </Button>
        </div>
      </div>

      <div className="panel p-6">
        <h3 className="text-lg font-semibold text-ink-950">Posts sincronizados</h3>
        {loading ? <p className="mt-4 text-sm text-slate-500">Carregando posts...</p> : null}
        {!loading && !data?.posts.length ? (
          <p className="mt-4 text-sm text-slate-500">
            Nenhum post sincronizado ainda. Conecte o Instagram para iniciar.
          </p>
        ) : null}
        <div className="mt-5 space-y-4">
          {data?.posts.map((post: InstagramPost) => (
            <article key={post.instagramPostId} className="rounded-2xl border border-slate-200 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                {post.mediaType} · {new Date(post.timestamp).toLocaleString("pt-BR")}
              </p>
              <p className="mt-2 text-sm text-slate-700">{post.caption ?? "Sem legenda."}</p>
              <div className="mt-3 flex gap-4 text-sm text-slate-600">
                <span>Curtidas: {post.likeCount ?? 0}</span>
                <span>Comentários: {post.commentsCount ?? 0}</span>
              </div>
              {post.permalink ? (
                <a
                  href={post.permalink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-sm font-semibold text-ink-950 underline"
                >
                  Ver post no Instagram
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
