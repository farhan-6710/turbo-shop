"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { useTransitionNavigate } from "@/lib/TransitionLink";

const SHOW_AFTER_MS = 3000;
const VISIBLE_MS = 7000;
const TOAST_ID = "shipping-fee";

type ShippingFeeToastProps = {
  heading: string;
  text: string;
};

/** Shows the repair shipping notice once per page view through the shared toaster. */
const ShippingFeeToast = ({ heading, text }: ShippingFeeToastProps) => {
  const navigate = useTransitionNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      toast.info(heading, {
        id: TOAST_ID,
        description: text,
        duration: VISIBLE_MS,
        action: { label: "Know more", onClick: () => void navigate("/contact-us") },
      });
    }, SHOW_AFTER_MS);

    return () => clearTimeout(timer);
  }, [heading, text, navigate]);

  return null;
};

export default ShippingFeeToast;
