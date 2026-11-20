"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { brand } from "@/constants/brand";
import { IMAGES } from "@/constants/images";
import HeroBackdrop from "./HeroBackdrop";
import HeroSpinBadge from "./HeroSpinBadge";

const TURBO_ROTATION_DEG = 45;
const FLOAT_DISTANCE_PX = 10;
const FLOAT_SECONDS = 5;

/** Turbo tilted 45° over a spinning compressor wheel and boost gauge, with the ring badge in the gauge gap. */
const HeroVisual = () => (
  <div className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[30rem] 2xl:max-w-[36rem]">
    <HeroBackdrop />

    <div className="absolute inset-0 grid place-items-center">
      <motion.div
        initial={{ opacity: 0, rotate: TURBO_ROTATION_DEG - 30, scale: 0.85 }}
        animate={{ opacity: 1, rotate: TURBO_ROTATION_DEG, scale: 1 }}
        transition={{ delay: 0.5, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="w-[74%]"
      >
        <motion.div
          animate={{ y: [0, -FLOAT_DISTANCE_PX, 0] }}
          transition={{ duration: FLOAT_SECONDS, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          <Image
            src={IMAGES.hero.turbo}
            alt={`${brand.name} turbocharger`}
            width={418}
            height={387}
            sizes="(min-width: 1536px) 28rem, (min-width: 640px) 24rem, 70vw"
            className="w-full h-auto drop-shadow-[0_35px_45px_rgba(0,0,0,0.6)]"
            priority
          />
        </motion.div>
      </motion.div>
    </div>

    <div className="absolute inset-x-0 bottom-0 left-5">
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
      >
        <HeroSpinBadge />
      </motion.div>
    </div>
  </div>
);

export default HeroVisual;
