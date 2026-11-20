"use client";

import { useEffect, useRef } from "react";
import { authClient } from "@/lib/auth/client";
import { clearAccountCart, loadAccountCart } from "@/services/accountCart";

/** Keeps the cart in step with the session. Renders nothing; mounted once in the root layout. */
const CartSync = () => {
  const { data: session, isPending } = authClient.useSession();
  const userId = session?.user?.id ?? null;
  const previous = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    if (isPending || previous.current === userId) return;
    const wasSignedIn = Boolean(previous.current);
    previous.current = userId;
    if (userId) void loadAccountCart();
    else if (wasSignedIn) clearAccountCart();
  }, [userId, isPending]);

  return null;
};

export default CartSync;
