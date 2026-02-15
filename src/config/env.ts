import dotenv from "dotenv";
import path from "path";
import { z } from "zod";

// Load correct env file based on NODE_ENV
dotenv.config({
  path: path.resolve(
    process.cwd(),
    `.env.${process.env.NODE_ENV || "development"}`
  )
});

// Validate ENV variables
const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]),
  PORT: z.string().transform(Number),
  MONGO_URI: z.string().min(1),
  JWT_SECRET: z.string().min(10)
});

export const env = envSchema.parse(process.env);
