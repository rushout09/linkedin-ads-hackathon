import express from "express";
import cors from "cors";
import campaignRoutes from "./routes/campaignRoutes.js";
import config from "./config/index.js";
import logger from "./utils/logger.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api/campaigns", campaignRoutes);

app.use(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    logger.error(`Unhandled error: ${err.message}`);
    res.status(500).json({ message: "Unexpected server error" });
  }
);

app.listen(config.port, () => {
  logger.info(`LinkedIn ads orchestrator listening on port ${config.port}`);
});


