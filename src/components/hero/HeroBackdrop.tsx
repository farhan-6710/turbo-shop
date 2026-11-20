"use client";

import { motion } from "framer-motion";

const SIZE = 400;
const CENTER = SIZE / 2;
const BLADE_COUNT = 16;
const BLADE_INNER = 58;
const BLADE_OUTER = 168;
const BLADE_SWEEP_DEG = 42;
const GAUGE_RADIUS = 196;
const GAUGE_START_DEG = 135;
const GAUGE_SWEEP_DEG = 270;
const GAUGE_FILL = 0.82;
const TICK_COUNT = 41;
const MAJOR_TICK_EVERY = 5;

/** Rounded so server and client render identical attributes (avoids hydration mismatches). */
const round = (value: number) => Math.round(value * 100) / 100;

const toPoint = (radius: number, deg: number) => {
  const rad = (deg * Math.PI) / 180;
  return { x: round(CENTER + radius * Math.cos(rad)), y: round(CENTER + radius * Math.sin(rad)) };
};

/** One curved compressor blade from the hub out to the rim. */
const bladePath = (angle: number) => {
  const start = toPoint(BLADE_INNER, angle);
  const control = toPoint((BLADE_INNER + BLADE_OUTER) / 2, angle + BLADE_SWEEP_DEG * 0.25);
  const end = toPoint(BLADE_OUTER, angle + BLADE_SWEEP_DEG);
  return `M${start.x},${start.y} Q${control.x},${control.y} ${end.x},${end.y}`;
};

const gaugeStart = toPoint(GAUGE_RADIUS, GAUGE_START_DEG);
const gaugeEnd = toPoint(GAUGE_RADIUS, GAUGE_START_DEG + GAUGE_SWEEP_DEG);
const GAUGE_ARC = `M${gaugeStart.x},${gaugeStart.y} A${GAUGE_RADIUS},${GAUGE_RADIUS} 0 1 1 ${gaugeEnd.x},${gaugeEnd.y}`;

const ticks = Array.from({ length: TICK_COUNT }, (_, index) => {
  const deg = GAUGE_START_DEG + (GAUGE_SWEEP_DEG / (TICK_COUNT - 1)) * index;
  const isMajor = index % MAJOR_TICK_EVERY === 0;
  const isLit = index / (TICK_COUNT - 1) <= GAUGE_FILL;
  return { deg, isMajor, isLit, from: toPoint(GAUGE_RADIUS - (isMajor ? 22 : 13), deg), to: toPoint(GAUGE_RADIUS - 6, deg) };
});

const SPIN_ORIGIN = "origin-center [transform-box:view-box] motion-reduce:animate-none";

/** Compressor wheel spinning inside a boost gauge that sweeps up on load. */
const HeroBackdrop = () => (
  <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
    <defs>
      <radialGradient id="hero-glow">
        <stop offset="0%" className="text-primary" stopColor="currentColor" stopOpacity="0.75" />
        <stop offset="60%" className="text-primary" stopColor="currentColor" stopOpacity="0.18" />
        <stop offset="100%" className="text-primary" stopColor="currentColor" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="hero-gauge" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" className="text-primary" stopColor="currentColor" />
        <stop offset="100%" className="text-ember" stopColor="currentColor" />
      </linearGradient>
      <filter id="hero-neon" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <circle cx={CENTER} cy={CENTER} r={CENTER} fill="url(#hero-glow)" />

    <g className={`${SPIN_ORIGIN} animate-spin-wheel text-primary`}>
      <circle cx={CENTER} cy={CENTER} r={BLADE_OUTER + 6} fill="none" stroke="currentColor" strokeOpacity="0.25" />
      {Array.from({ length: BLADE_COUNT }, (_, index) => (
        <path key={index} d={bladePath((360 / BLADE_COUNT) * index)} fill="none" stroke="currentColor" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
      ))}
      <circle cx={CENTER} cy={CENTER} r={BLADE_INNER} fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeOpacity="0.5" />
    </g>

    <g className={`${SPIN_ORIGIN} animate-spin-orbit text-primary`}>
      <circle cx={CENTER} cy={CENTER} r={BLADE_OUTER + 16} fill="none" stroke="currentColor" strokeOpacity="0.5" strokeDasharray="2 8" />
    </g>

    <path d={GAUGE_ARC} fill="none" className="stroke-neutral-300 dark:stroke-neutral-800" strokeWidth="6" strokeLinecap="round" />
    <motion.path
      d={GAUGE_ARC}
      fill="none"
      stroke="url(#hero-gauge)"
      strokeWidth="6"
      strokeLinecap="round"
      filter="url(#hero-neon)"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: GAUGE_FILL }}
      transition={{ delay: 0.6, duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
    />

    {ticks.map(({ deg, isMajor, isLit, from, to }) => (
      <motion.line
        key={deg}
        x1={from.x}
        y1={from.y}
        x2={to.x}
        y2={to.y}
        strokeWidth={isMajor ? 2.5 : 1.2}
        strokeLinecap="round"
        className={isLit ? "stroke-primary" : "stroke-neutral-400 dark:stroke-neutral-700"}
        initial={{ opacity: 0.2 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 + ((deg - GAUGE_START_DEG) / GAUGE_SWEEP_DEG) * 2 }}
      />
    ))}
  </svg>
);

export default HeroBackdrop;
