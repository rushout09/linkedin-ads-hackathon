import { type Request, type Response, type NextFunction } from "express";
import { z } from "zod";
import linkedinService from "../services/linkedinService.js";
import logger from "../utils/logger.js";

const campaignSchema = z.object({
  projectName: z.string().min(2, "Project name is required"),
  websiteUrl: z.string().url("Website URL must be valid"),
  objective: z.enum([
    "BRAND_AWARENESS",
    "LEAD_GENERATION",
    "WEBSITE_VISITS",
    "ENGAGEMENT"
  ]),
  dailyBudget: z.number().min(50, "Minimum daily budget is $50"),
  audiencePersona: z
    .string()
    .min(5, "Please describe who you want to reach")
    .max(280, "Keep persona descriptions concise")
});

export async function createCampaign(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const payload = campaignSchema.parse(req.body);
    const draft = await linkedinService.createCampaignDraft(payload);

    logger.info(
      `LinkedIn draft created for ${payload.projectName} (${draft.campaignId})`
    );

    res.status(201).json(draft);
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({
        message: "Validation failed",
        issues: error.errors
      });
      return;
    }
    next(error);
  }
}


