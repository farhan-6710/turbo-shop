"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth/client";
import { useToast } from "./useToast";

export type AuthMode = "signin" | "signup";

interface AuthFields {
  name: string;
  email: string;
  password: string;
}

const readFields = (form: HTMLFormElement): AuthFields => {
  const data = new FormData(form);
  return {
    name: String(data.get("name") ?? "").trim(),
    email: String(data.get("email") ?? "").trim(),
    password: String(data.get("password") ?? ""),
  };
};

/** Only same-site paths are allowed as the redirect after sign-in. */
export const safeNext = (next: string | null): string => (next?.startsWith("/") && !next.startsWith("//") ? next : "/");

const signIn = ({ email, password }: AuthFields) => authClient.signIn.email({ email, password });

const signUp = ({ name, email, password }: AuthFields) => authClient.signUp.email({ name, email, password });

const COPY = {
  signin: { pending: "Signing you in…", success: "Welcome back", failure: "Couldn't sign you in" },
  signup: { pending: "Creating your account…", success: "Account created", failure: "Couldn't create your account" },
} as const;

/** Submits the sign-in or sign-up form, toasts the result, then returns to where the user came from. */
export const useAuthForm = (mode: AuthMode) => {
  const toast = useToast();
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const [submitting, setSubmitting] = useState(false);
  const copy = COPY[mode];

  const submit = async (fields: AuthFields) => {
    setSubmitting(true);
    const id = toast({ type: "pending", title: copy.pending });
    const { error } = await (mode === "signin" ? signIn(fields) : signUp(fields));
    setSubmitting(false);
    if (error) return toast({ id, type: "failure", title: copy.failure, description: error.message ?? "Please try again." });
    toast({ id, type: "success", title: copy.success, description: fields.name || fields.email });
    router.replace(next);
    router.refresh();
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submit(readFields(event.currentTarget));
  };

  return { submitting, onSubmit, next };
};
