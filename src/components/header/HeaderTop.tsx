"use client";

// src/components/HeaderTop.tsx
import React, { useState, useEffect } from "react";
import { IoChatbubbleSharp } from "react-icons/io5";
import { TransitionLink } from "@/lib/TransitionLink";
import SocialLinks from "@/components/footer/SocialLinks";

const HeaderTop: React.FC = () => {
  const [mounted, setMounted] = useState(false); // To track if the component has mounted

  // Run this effect once on mount to change the mounted state to true
  useEffect(() => {
    setMounted(true);
  }, []);

  // Only render the component when it's mounted
  if (!mounted) {
    return null; // Optionally, you can return a loading spinner or a placeholder here
  }

  return (
    <header className="bg-primary py-3 font-display">
      <div className="container mx-auto flex items-center justify-center gap-6 sm:gap-12 px-0">
        <TransitionLink href="/contact-us" className="flex items-center gap-2 text-whiteOne hover:text-whiteOne hover:opacity-90 dark:hover:text-whiteOne">
          <IoChatbubbleSharp className="text-xl" aria-hidden="true" />
          <span className="text-md font-bold">GET A QUOTE</span>
        </TransitionLink>
        <SocialLinks variant="bar" className="gap-3" />
      </div>
    </header>
  );
};

export default HeaderTop;
