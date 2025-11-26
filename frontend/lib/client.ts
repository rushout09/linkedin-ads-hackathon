import axios from "axios";

const client = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000",
  timeout: 8000
});

export interface CampaignPayload {
  projectName: string;
  websiteUrl: string;
  objective: string;
  dailyBudget: number;
  audiencePersona: string;
}

export interface CampaignResponse {
  campaignId: string;
  status: "draft" | "queued" | "active";
  previewHeadline: string;
  previewBody: string;
  createdAt: string;
}

export async function createCampaign(payload: CampaignPayload) {
  const { data } = await client.post<CampaignResponse>(
    "/api/campaigns",
    payload
  );
  return data;
}

