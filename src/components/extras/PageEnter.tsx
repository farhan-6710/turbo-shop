"use client";

import usePreLoaderAnimation from "@/lib/usePreLoaderAnimation";

/** Plays the page fade-in on arrival. Lets server-rendered pages keep the client transition. */
const PageEnter = () => {
  usePreLoaderAnimation();
  return null;
};

export default PageEnter;
