"use client";

import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthMode, useAuthForm } from "@/hooks/useAuthForm";

const MIN_PASSWORD = 8;
const FIELD = "h-12 rounded-xl bg-background font-sans text-base";
const LABEL = "font-sans text-sm font-semibold uppercase tracking-wider text-muted-foreground";

interface AuthFormProps {
  mode: AuthMode;
}

/** Email and password form; sign-up adds a name field. */
const AuthForm = ({ mode }: AuthFormProps) => {
  const { submitting, onSubmit } = useAuthForm(mode);
  const isSignup = mode === "signup";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {isSignup && (
        <div className="space-y-2">
          <Label htmlFor="name" className={LABEL}>Full name</Label>
          <Input id="name" name="name" autoComplete="name" required minLength={2} placeholder="Your name" className={FIELD} />
        </div>
      )}
      <div className="space-y-2">
        <Label htmlFor="email" className={LABEL}>Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className={FIELD} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password" className={LABEL}>Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          required
          minLength={MIN_PASSWORD}
          autoComplete={isSignup ? "new-password" : "current-password"}
          placeholder={isSignup ? `At least ${MIN_PASSWORD} characters` : "Your password"}
          className={FIELD}
        />
      </div>
      <Button type="submit" size="lg" disabled={submitting} className="h-12 w-full gap-2 font-sans text-base">
        {submitting && <Loader2 className="animate-spin" aria-hidden="true" />}
        {isSignup ? "Create account" : "Sign in"}
      </Button>
    </form>
  );
};

export default AuthForm;
