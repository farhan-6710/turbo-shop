import "server-only";
import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth/server";

export const ok = <T>(data: T, status = 200) => NextResponse.json(data, { status });

export const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export const unauthorized = () => fail("Sign in to continue.", 401);

/** The signed-in user's id, or null. */
export const getUserId = async (): Promise<string | null> => {
  const { data } = await auth.getSession();
  return data?.user?.id ?? null;
};

/** Parses a JSON body against a schema; null when the body is missing or invalid. */
export const parseBody = async <T>(request: Request, schema: z.ZodType<T>): Promise<T | null> => {
  const json = await request.json().catch(() => null);
  const result = schema.safeParse(json);
  return result.success ? result.data : null;
};

/** Logs the detail on the server and answers with a generic 500. */
export const serverError = (context: string, error: unknown) => {
  console.error(`[api] ${context}`, error);
  return fail("Something went wrong. Please try again.", 500);
};
