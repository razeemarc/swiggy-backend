import winston from "winston";
import path from "path";
import DailyRotateFile from "winston-daily-rotate-file";
import { env } from "./env";

const logDir = path.resolve("logs");

const isProduction = env.NODE_ENV === "production";

const logger = winston.createLogger({
  level: isProduction ? "info" : "debug",

  format: winston.format.combine(
    winston.format.timestamp({
      format: () => new Date().toISOString() // ✅ UTC ISO
    }),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),

  defaultMeta: {
    service: "rental-backend"
  },

  transports: [
    new winston.transports.Console({
      format: isProduction
        ? winston.format.json()
        : winston.format.combine(
            winston.format.colorize(),
            winston.format.simple()
          )
    }),

    // 🔥 Error Logs Rotation
    new DailyRotateFile({
      dirname: logDir,
      filename: "error-%DATE%.log",
      datePattern: "YYYY-MM-DD",
      level: "error",
      zippedArchive: true,   // compress old logs
      maxSize: "20m",        // rotate if >20MB
      maxFiles: "14d"        // keep logs for 14 days
    }),

    // 🔥 Combined Logs Rotation
    new DailyRotateFile({
      dirname: logDir,
      filename: "combined-%DATE%.log",
      datePattern: "YYYY-MM-DD",
      zippedArchive: true,
      maxSize: "20m",
      maxFiles: "14d"
    })
  ]
});

export default logger;
