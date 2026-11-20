"use client";

import { motion } from "framer-motion";
import { Car, Gauge, Star, Truck, Wrench } from "lucide-react";
import { brand } from "@/constants/brand";

const CLIENT_ICONS = [Car, Truck, Wrench, Gauge];
const RATING_STARS = 5;

/** Client count with a stacked icon row, plus the average rating. */
const HeroTrustBadge = () => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 1.6, duration: 0.5 }}
    className="inline-flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl border border-gray-200 dark:border-neutral-800 bg-whiteTwo/80 dark:bg-blackTwo/80 backdrop-blur-md px-4 py-3 w-fit"
  >
    <div className="flex items-center gap-3">
      <div className="flex -space-x-2.5">
        {CLIENT_ICONS.map((Icon, index) => (
          <span
            key={index}
            className="grid size-9 place-items-center rounded-full border-2 border-whiteTwo dark:border-blackTwo bg-primary text-whiteOne odd:bg-blackOne dark:odd:bg-neutral-700"
          >
            <Icon className="size-4" aria-hidden="true" />
          </span>
        ))}
      </div>
      <div className="leading-tight">
        <p className="font-display text-xl font-bold">{brand.trust.clients}</p>
        <p className="text-sm text-neutral-600 dark:text-gray-400">{brand.trust.clientsLabel}</p>
      </div>
    </div>

    <span className="hidden sm:block h-10 w-px bg-gray-300 dark:bg-neutral-700" aria-hidden="true" />

    <div className="leading-tight">
      <div className="flex items-center gap-1.5">
        <span className="font-display text-xl font-bold">{brand.trust.rating}</span>
        <span className="flex text-primary" aria-label={`${brand.trust.rating} out of ${RATING_STARS}`}>
          {Array.from({ length: RATING_STARS }, (_, index) => (
            <Star key={index} className="size-4 fill-current" aria-hidden="true" />
          ))}
        </span>
      </div>
      <p className="text-sm text-neutral-600 dark:text-gray-400">{brand.trust.ratingLabel}</p>
    </div>
  </motion.div>
);

export default HeroTrustBadge;
