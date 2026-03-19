import type {
  ConnectedPlatform,
  MetricCardData,
  PostInsight,
  PredictionSummary,
  Recommendation
} from "@/types";

export const metricCards: MetricCardData[] = [
  {
    label: "Engajamento médio",
    value: "8,7%",
    delta: "+1,4% vs. semana passada",
    trend: "up"
  },
  {
    label: "Alcance total",
    value: "412 mil",
    delta: "+12,6% nos últimos 30 dias",
    trend: "up"
  },
  {
    label: "Retenção de vídeo",
    value: "54s",
    delta: "-3,1s no conteúdo curto",
    trend: "down"
  },
  {
    label: "Receita estimada",
    value: "R$ 18,4 mil",
    delta: "+9,2% com vídeos patrocinados",
    trend: "up"
  }
];

export const connectedPlatforms: ConnectedPlatform[] = [
  {
    id: "instagram",
    name: "Instagram",
    handle: "@creator.lab",
    followers: "184 mil",
    engagementRate: "7,4%",
    status: "connected",
    lastSync: "Sincronizado há 3 min"
  },
  {
    id: "tiktok",
    name: "TikTok",
    handle: "@creator.lab",
    followers: "96 mil",
    engagementRate: "9,8%",
    status: "connected",
    lastSync: "Sincronizado há 6 min"
  },
  {
    id: "youtube",
    name: "YouTube",
    handle: "Creator Lab",
    followers: "41 mil",
    engagementRate: "6,2%",
    status: "attention",
    lastSync: "Token expira hoje"
  }
];

export const topPosts: PostInsight[] = [
  {
    id: "1",
    title: "3 gatilhos mentais para Reels que convertem",
    platform: "instagram",
    publishedAt: "Hoje, 10:00",
    engagement: "12,8%",
    reach: "62 mil",
    trend: "up"
  },
  {
    id: "2",
    title: "Antes e depois da estratégia de thumbnails",
    platform: "youtube",
    publishedAt: "Ontem, 18:30",
    engagement: "8,1%",
    reach: "21 mil",
    trend: "up"
  },
  {
    id: "3",
    title: "Checklist rápido para vídeos patrocinados",
    platform: "tiktok",
    publishedAt: "Seg, 14:15",
    engagement: "5,9%",
    reach: "33 mil",
    trend: "down"
  }
];

export const recommendations: Recommendation[] = [
  {
    id: "1",
    title: "Publique conteúdo educativo às 11:30",
    detail: "Seu público reage melhor a conteúdos de tutorial entre 11h e 13h nos dias úteis.",
    impact: "Pode elevar o alcance em até 14%"
  },
  {
    id: "2",
    title: "Reduza a abertura para menos de 4 segundos",
    detail: "Os vídeos com hook mais direto mantêm 18% mais retenção até o segundo 15.",
    impact: "Melhora retenção e tempo médio assistido"
  },
  {
    id: "3",
    title: "Reforce CTA para comentário qualificado",
    detail: "Perguntas fechadas têm mais volume, mas perguntas comparativas geram comentários de maior valor.",
    impact: "Aumenta profundidade do engajamento"
  }
];

export const predictionSummary: PredictionSummary = {
  score: 82,
  expectedReach: "48 mil a 63 mil",
  expectedEngagement: "7,9% a 9,1%",
  monetizationPotential: "R$ 1,2 mil a R$ 1,8 mil",
  viralityChance: "18%"
};
