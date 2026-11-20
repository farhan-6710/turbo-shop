"use client";

import { useCallback } from "react";
import { toast as sonner } from "sonner";

export type ToastType = "success" | "failure" | "pending";

export interface ToastOptions {
  title: string;
  description?: string;
  type: ToastType;
  /** Pass the id a pending toast returned to turn it into the success or failure toast. */
  id?: string | number;
}

const SHOW = {
  success: sonner.success,
  failure: sonner.error,
  pending: sonner.loading,
} as const;

/** One toast call for every create, update and delete: `toast({ title, description, type })`. */
export const useToast = () =>
  useCallback(
    ({ title, description, type, id }: ToastOptions) => SHOW[type](title, { description, id }),
    []
  );
