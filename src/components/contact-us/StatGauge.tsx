"use client";

import { motion } from "framer-motion";

const RADIUS = 42;
const SWEEP = 0.75; // 270° gauge, like the hero
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

interface StatGaugeProps {
  label: string;
  percentage: number;
}

/** Small boost-gauge dial that fills to a percentage when scrolled into view. */
const StatGauge = ({ label, percentage }: StatGaugeProps) => {
  const track = CIRCUMFERENCE * SWEEP;
  const fill = track * (percentage / 100);

  return (
    <figure className="flex items-center gap-4">
      <div className="relative size-24 shrink-0">
        <svg viewBox="0 0 100 100" className="size-full rotate-[135deg]" aria-hidden="true">
          <circle cx="50" cy="50" r={RADIUS} fill="none" strokeWidth="7" strokeLinecap="round" className="stroke-neutral-200 dark:stroke-neutral-700" strokeDasharray={`${track} ${CIRCUMFERENCE}`} />
          <motion.circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            strokeWidth="7"
            strokeLinecap="round"
            className="stroke-primary"
            initial={{ strokeDasharray: `0 ${CIRCUMFERENCE}` }}
            whileInView={{ strokeDasharray: `${fill} ${CIRCUMFERENCE}` }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <span className="absolute inset-0 grid place-items-center font-display text-2xl font-extrabold">{percentage}%</span>
      </div>
      <figcaption className="font-sans text-sm font-semibold uppercase tracking-wider text-muted-foreground">{label}</figcaption>
    </figure>
  );
};

export default StatGauge;
