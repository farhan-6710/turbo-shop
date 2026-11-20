"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { brand } from "@/constants/brand";
import { IMAGES } from "@/constants/images";
import HeroHeading from "./HeroHeading";
import HeroTrustBadge from "./HeroTrustBadge";
import HeroVisual from "./HeroVisual";

const SERVICE_DELAY = 1.7;
const SERVICE_STAGGER = 0.2;

const HeroSection = () => {
  const [mounted, setMounted] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // Prevents hydration errors

  return (
    <section className="relative flex items-center lg:min-h-hero bg-whiteOne dark:bg-blackOne text-blackTwo dark:text-whiteOne px-6 md:px-16 py-16 lg:py-12 overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 bg-cover bg-right-bottom"
        style={{
          backgroundImage: `url(${IMAGES.patterns.tyrePrint})`,
          opacity: theme === "dark" ? 1 : 0.3,
        }}
      />

      {/* 6:4 grid — copy left, image right */}
      <div className="relative z-10 w-full max-w-7xl 2xl:max-w-[90rem] mx-auto grid grid-cols-1 lg:grid-cols-10 items-center gap-10 lg:gap-12">
        <div className="lg:col-span-6 flex flex-col gap-8 lg:gap-10">
          <div>
            <HeroHeading />

            <motion.p
              className="text-base md:text-lg font-light leading-relaxed text-stone-700 dark:text-gray-300 mt-6 max-w-2xl"
              initial={{ filter: "blur(10px)", opacity: 0 }}
              animate={{ filter: "blur(0)", opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.5 }}
            >
              {brand.description}
            </motion.p>
          </div>

          <HeroTrustBadge />

          <div className="grid grid-cols-3 gap-4 sm:gap-6 text-base sm:text-xl font-medium">
            {brand.services.map((service, index) => (
              <motion.p
                key={service}
                className="font-display font-bold border-t-2 border-primary pt-4 max-w-[12rem]"
                initial={{ x: 200, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{
                  delay: SERVICE_DELAY + index * SERVICE_STAGGER,
                  duration: 0.2,
                }}
              >
                {service}
              </motion.p>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
