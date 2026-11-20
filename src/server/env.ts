import "server-only";
import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  NEON_AUTH_BASE_URL: z.string().url(),
  NEON_AUTH_COOKIE_SECRET: z.string().min(32),
});

/** Server env, validated once at startup so a missing secret fails loudly. */
export const env = envSchema.parse(process.env);
