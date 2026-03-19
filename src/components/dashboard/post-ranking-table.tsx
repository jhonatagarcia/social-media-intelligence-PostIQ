import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { PostInsight } from "@/types";

interface PostRankingTableProps {
  posts: PostInsight[];
}

export function PostRankingTable({ posts }: PostRankingTableProps) {
  return (
    <div className="panel overflow-hidden">
      <div className="border-b border-slate-200 px-6 py-5">
        <h3 className="text-lg font-semibold text-ink-950">Ranking de posts</h3>
        <p className="mt-1 text-sm text-slate-500">
          Conteúdos com melhor eficiência recente por plataforma.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-6 py-4 font-medium">Post</th>
              <th className="px-6 py-4 font-medium">Plataforma</th>
              <th className="px-6 py-4 font-medium">Publicado</th>
              <th className="px-6 py-4 font-medium">Engajamento</th>
              <th className="px-6 py-4 font-medium">Alcance</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => {
              const positive = post.trend === "up";
              const TrendIcon = positive ? ArrowUpRight : ArrowDownRight;

              return (
                <tr key={post.id} className="border-t border-slate-100">
                  <td className="px-6 py-4 font-medium text-ink-950">
                    {post.title}
                  </td>
                  <td className="px-6 py-4">
                    <Badge>{post.platform}</Badge>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{post.publishedAt}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1 ${
                        positive ? "text-signal-700" : "text-orange-700"
                      }`}
                    >
                      <TrendIcon className="h-4 w-4" />
                      {post.engagement}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-700">{post.reach}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
