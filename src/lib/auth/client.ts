"use client";

import { createAuthClient } from "@neondatabase/auth/next";

/** Neon Auth in the browser: sign in, sign up, sign out and `useSession()`. Talks to `/api/auth`. */
export const authClient = createAuthClient();
