"use client";

import { LogIn, LogOut, ShoppingCart, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth/client";
import { TransitionLink } from "@/lib/TransitionLink";
import { useToast } from "@/hooks/useToast";
import { cn } from "@/lib/utils";

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

/** Signed out: a "Sign in" button. Signed in: avatar menu with the cart and sign out. */
const AccountMenu = ({ className }: { className?: string }) => {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const toast = useToast();

  const signOut = async () => {
    await authClient.signOut();
    toast({ type: "success", title: "Signed out", description: "Your cart is saved to your account." });
    router.refresh();
  };

  if (isPending) return <span className={cn("size-9", className)} aria-hidden="true" />;

  if (!session?.user) {
    return (
      <Button asChild variant="outline" size="sm" className={cn("h-9 gap-2 font-sans text-sm", className)}>
        <TransitionLink href="/auth" className="hover:text-foreground dark:hover:text-foreground">
          <LogIn aria-hidden="true" />
          Sign in
        </TransitionLink>
      </Button>
    );
  }

  const { name, email } = session.user;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className={cn("size-9 rounded-full font-sans text-sm font-semibold", className)} aria-label="Account menu">
          {initialsOf(name || email) || <UserRound aria-hidden="true" />}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60 font-sans">
        <DropdownMenuLabel className="space-y-0.5">
          <span className="block truncate">{name}</span>
          <span className="block truncate text-xs font-normal text-muted-foreground">{email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => router.push("/my-cart")} className="cursor-pointer gap-2">
          <ShoppingCart className="size-4" aria-hidden="true" />
          My cart
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => void signOut()} className="cursor-pointer gap-2">
          <LogOut className="size-4" aria-hidden="true" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default AccountMenu;
