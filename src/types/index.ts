export type PlatformId =
  | "instagram"
  | "tiktok"
  | "youtube"
  | "x"
  | "linkedin";

export interface MetricCardData {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
}

export interface ConnectedPlatform {
  id: PlatformId;
  name: string;
  handle: string;
  followers: string;
  engagementRate: string;
  status: "connected" | "attention";
  lastSync: string;
}

export interface PostInsight {
  id: string;
  title: string;
  platform: PlatformId;
  publishedAt: string;
  engagement: string;
  reach: string;
  trend: "up" | "down";
}

export interface Recommendation {
  id: string;
  title: string;
  detail: string;
  impact: string;
}

export interface PredictionSummary {
  score: number;
  expectedReach: string;
  expectedEngagement: string;
  monetizationPotential: string;
  viralityChance: string;
}
