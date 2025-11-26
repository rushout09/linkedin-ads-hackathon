import dotenv from "dotenv";

dotenv.config();

const config = {
  env: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? 4000),
  linkedin: {
    clientId: process.env.LINKEDIN_CLIENT_ID ?? "sandbox-client-id",
    clientSecret: process.env.LINKEDIN_CLIENT_SECRET ?? "sandbox-secret",
    accessToken: process.env.LINKEDIN_ACCESS_TOKEN ?? "sandbox-token",
    apiBaseUrl:
      process.env.LINKEDIN_API_BASE_URL ??
      "https://api.linkedin.com/v2/marketing"
  }
};

export default config;

