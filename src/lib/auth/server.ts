import "server-only";
import { createNeonAuth } from "@neondatabase/auth/next/server";
import { env } from "@/server/env";

/** Neon Auth on the server: the `/api/auth` handler and session lookups in route handlers. */
export const auth = createNeonAuth({
  baseUrl: env.NEON_AUTH_BASE_URL,
  cookies: { secret: env.NEON_AUTH_COOKIE_SECRET },
});
