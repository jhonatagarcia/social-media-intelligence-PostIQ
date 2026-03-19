import { MetricCard } from "@/components/dashboard/metric-card";
import { PlatformCard } from "@/components/dashboard/platform-card";
import { PostRankingTable } from "@/components/dashboard/post-ranking-table";
import { PredictionPanel } from "@/components/dashboard/prediction-panel";
import { RecommendationList } from "@/components/dashboard/recommendation-list";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  connectedPlatforms,
  metricCards,
  predictionSummary,
  recommendations,
  topPosts
} from "@/lib/mocks/dashboard";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="space-y-5">
        <SectionHeading
          eyebrow="Visão geral"
          title="Painel de inteligência operacional"
          description="Observe sinais de performance, tendências de audiência e alavancas acionáveis para as próximas publicações."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {metricCards.map((card) => (
            <MetricCard key={card.label} {...card} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <PostRankingTable posts={topPosts} />
        <PredictionPanel prediction={predictionSummary} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-4">
          <SectionHeading
            eyebrow="Contas conectadas"
            title="Saúde das integrações"
            description="Garanta sincronização estável para alimentar os modelos e o histórico analítico."
          />
          <div className="grid gap-4">
            {connectedPlatforms.map((platform) => (
              <PlatformCard key={platform.id} {...platform} />
            ))}
          </div>
        </div>

        <RecommendationList items={recommendations} />
      </section>
    </div>
  );
}
