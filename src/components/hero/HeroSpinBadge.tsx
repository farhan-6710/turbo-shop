import { Fan } from "lucide-react";
import { brand } from "@/constants/brand";

const RING_RADIUS = 38;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

/** Circular rotating text ring with a turbine icon in the middle. */
const HeroSpinBadge = () => (
  <div className="relative size-28 xl:size-32 rounded-full bg-whiteOne/80 dark:bg-blackTwo/80 backdrop-blur-md border-2 border-primary shadow-dark">
    <svg
      viewBox="0 0 100 100"
      className="absolute inset-0 size-full animate-spin-badge motion-reduce:animate-none"
      aria-hidden="true"
    >
      <defs>
        <path
          id="hero-badge-ring"
          d={`M50,50 m-${RING_RADIUS},0 a${RING_RADIUS},${RING_RADIUS} 0 1,1 ${RING_RADIUS * 2},0 a${RING_RADIUS},${RING_RADIUS} 0 1,1 -${RING_RADIUS * 2},0`}
        />
      </defs>
      <text className="fill-blackTwo dark:fill-whiteOne font-sans text-[9px] font-semibold uppercase">
        <textPath href="#hero-badge-ring" textLength={RING_LENGTH} lengthAdjust="spacing">{brand.badgeRing}</textPath>
      </text>
    </svg>
    <div className="absolute inset-0 grid place-items-center">
      <span className="grid size-11 place-items-center rounded-full bg-primary text-whiteOne">
        <Fan className="size-6 animate-spin-fan motion-reduce:animate-none" />
      </span>
    </div>
  </div>
);

export default HeroSpinBadge;
