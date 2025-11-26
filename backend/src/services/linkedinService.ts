import { nanoid } from "nanoid";
import type { CampaignDraft, CampaignRequest } from "../types/index.js";
import config from "../config/index.js";
import logger from "../utils/logger.js";

export class LinkedinService {
  async createCampaignDraft(payload: CampaignRequest): Promise<CampaignDraft> {
    // In a real implementation we'd use LinkedIn's Marketing API here.
    // We keep the structure identical to make the swap seamless later.
    logger.info(
      `Simulating LinkedIn campaign creation for ${payload.projectName}`
    );

    const syntheticHeadline = `Launch ${payload.projectName} with ${payload.objective
      .toLowerCase()
      .replace("_", " ")}`;
    const syntheticBody = `Drive intent from ${payload.audiencePersona} on LinkedIn. Budget ${payload.dailyBudget}/day keeps you in-market with compliant creative blocks routed via ${payload.websiteUrl}.`;

    return {
      campaignId: `cmp_${nanoid(10)}`,
      status: "draft",
      previewHeadline: syntheticHeadline,
      previewBody: syntheticBody,
      createdAt: new Date().toISOString()
    };
  }

  getLinkedinConfig() {
    return config.linkedin;
  }
}

const linkedinService = new LinkedinService();

export default linkedinService;

