"use client";

import Link, { LinkProps } from "next/link";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { cn } from "@/lib/utils";

const TRANSITION_MS = 500;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Navigates with the page fade (`body.page-transition`) used across the site. */
export const useTransitionNavigate = () => {
  const router = useRouter();

  return useCallback(
    async (href: string) => {
      const body = document.querySelector("body");
      body?.classList.add("page-transition");
      await sleep(TRANSITION_MS);
      router.push(href);
      await sleep(TRANSITION_MS); /* enter animation */
      body?.classList.remove("page-transition");
    },
    [router]
  );
};

interface TransitionLinkProps extends LinkProps {
  children: React.ReactNode;
  href: string;
  className?: string;
  "aria-label"?: string;
}

export const TransitionLink = ({ children, href, className, ...props }: TransitionLinkProps) => {
  const navigate = useTransitionNavigate();

  const handleTransition = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return; // let new-tab clicks through
    event.preventDefault();
    void navigate(href);
  };

  return (
    <Link
      onClick={handleTransition}
      href={href}
      {...props}
      className={cn("hover:text-primary dark:hover:text-primaryhover transition", className)}
    >
      {children}
    </Link>
  );
};
