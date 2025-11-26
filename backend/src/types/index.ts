export type CampaignObjective =
  | "BRAND_AWARENESS"
  | "LEAD_GENERATION"
  | "WEBSITE_VISITS"
  | "ENGAGEMENT";

export interface CampaignRequest {
  projectName: string;
  websiteUrl: string;
  objective: CampaignObjective;
  dailyBudget: number;
  audiencePersona: string;
}

export interface CampaignDraft {
  campaignId: string;
  status: "draft" | "queued" | "active";
  previewHeadline: string;
  previewBody: string;
  createdAt: string;
}

