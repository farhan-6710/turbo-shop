"use client";

import { useCallback, useEffect, useState } from "react";
import type { UniversalPart } from "@/data/universalParts";

type LoadState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; parts: UniversalPart[] };

const ENDPOINT = "/api/tabsData";

const fetchParts = async (signal: AbortSignal): Promise<UniversalPart[] | null> => {
  const response = await fetch(ENDPOINT, { signal }).catch(() => null);
  if (!response?.ok) return null;
  const parts: unknown = await response.json().catch(() => null);
  return Array.isArray(parts) ? (parts as UniversalPart[]) : null;
};

/** Loads the universal part families; `reload` retries after an error. */
export const useUniversalParts = () => {
  const [state, setState] = useState<LoadState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    void fetchParts(controller.signal).then((parts) => {
      if (controller.signal.aborted) return;
      setState(parts ? { status: "ready", parts } : { status: "error" });
    });
    return () => controller.abort();
  }, [attempt]);

  const reload = useCallback(() => {
    setState({ status: "loading" });
    setAttempt((count) => count + 1);
  }, []);

  return { state, reload };
};
