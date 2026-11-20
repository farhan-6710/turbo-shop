import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { env } from "@/server/env";
import * as schema from "./schema";

/** Drizzle over Neon's HTTP driver: one stateless request per query, fine for serverless routes. */
export const db = drizzle(neon(env.DATABASE_URL), { schema });
