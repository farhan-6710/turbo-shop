"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { ModeToggle } from "@/components/header/ModeToggle";
import { brand } from "@/constants/brand";
import { authClient } from "@/lib/auth/client";
import { TransitionLink } from "@/lib/TransitionLink";
import { AuthMode, safeNext } from "@/hooks/useAuthForm";
import AuthBrandPanel from "./AuthBrandPanel";
import AuthForm from "./AuthForm";

const COPY: Record<AuthMode, { title: string; description: string; switchText: string; switchLabel: string; switchMode: AuthMode }> = {
  signin: {
    title: "Sign in",
    description: "Welcome back. Your saved cart is waiting.",
    switchText: "New here?",
    switchLabel: "Create an account",
    switchMode: "signup",
  },
  signup: {
    title: "Create your account",
    description: "Save your cart across devices and keep your enquiries together.",
    switchText: "Already have an account?",
    switchLabel: "Sign in",
    switchMode: "signin",
  },
};

const modeFrom = (value: string | null): AuthMode => (value === "signup" ? "signup" : "signin");

/** Sign in and sign up, switched by `?mode=signup`. Signed-in visitors are sent back to the shop. */
const AuthScreen = () => {
  const params = useSearchParams();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const mode = modeFrom(params.get("mode"));
  const copy = COPY[mode];
  const next = params.get("next");
  const switchHref = `/auth?mode=${copy.switchMode}${next ? `&next=${encodeURIComponent(next)}` : ""}`;

  useEffect(() => {
    if (session?.user) router.replace(safeNext(next));
  }, [session?.user, router, next]);

  return (
    <div className="grid min-h-svh bg-background lg:grid-cols-[1.1fr_1fr]">
      <AuthBrandPanel />
      <main className="flex min-w-0 flex-col p-4 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <TransitionLink href="/" className="inline-flex items-center gap-2 font-sans text-sm font-medium text-muted-foreground">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to shop
          </TransitionLink>
          <ModeToggle />
        </div>

        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-sm">
            <Image src={brand.logo.icon} alt="" width={64} height={55} className="mb-6 lg:hidden" />
            <header className="mb-8 space-y-2">
              <h1 className="text-4xl font-extrabold leading-tight">{copy.title}</h1>
              <p className="text-muted-foreground">{copy.description}</p>
            </header>
            <AuthForm key={mode} mode={mode} />
            <p className="mt-6 text-center font-sans text-sm text-muted-foreground">
              {copy.switchText}{" "}
              <TransitionLink href={switchHref} className="font-semibold text-foreground underline underline-offset-4">
                {copy.switchLabel}
              </TransitionLink>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AuthScreen;
