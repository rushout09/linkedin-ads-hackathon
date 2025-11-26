import winston from "winston";
import config from "../config/index.js";

const logger = winston.createLogger({
  level: config.env === "production" ? "info" : "debug",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.colorize({ all: true }),
    winston.format.printf(({ level, message, timestamp }) => {
      return `[${timestamp}] ${level}: ${message as string}`;
    })
  ),
  transports: [new winston.transports.Console()]
});

export default logger;

