"use client";

import { motion, type MotionValue, useTransform } from "framer-motion";
import { GAUGE_ARC, GAUGE_CENTER, GAUGE_HEIGHT, GAUGE_RADIUS, GAUGE_TICKS, GAUGE_WIDTH, REDLINE, pointAt } from "./gaugeGeometry";

const NEEDLE_LENGTH = GAUGE_RADIUS - 70;
const redlineArc = (() => {
  const from = pointAt(GAUGE_RADIUS, REDLINE);
  const to = pointAt(GAUGE_RADIUS, 1);
  return `M${from.x},${from.y} A${GAUGE_RADIUS},${GAUGE_RADIUS} 0 0 1 ${to.x},${to.y}`;
})();

const tickClass = (isLit: boolean, isRedline: boolean) => {
  if (!isLit) return "stroke-neutral-300 dark:stroke-neutral-700";
  return isRedline ? "stroke-destructive" : "stroke-primary";
};

/** The footer's boost gauge. `boost` (0–1) drives the lit arc, the lit ticks and the needle. */
const FooterGauge = ({ boost }: { boost: MotionValue<number> }) => {
  // Endpoints instead of a rotation: framer-motion sets its own transform origin on SVG groups.
  const needleX = useTransform(boost, (value) => pointAt(NEEDLE_LENGTH, value).x);
  const needleY = useTransform(boost, (value) => pointAt(NEEDLE_LENGTH, value).y);

  return (
    <svg viewBox={`0 0 ${GAUGE_WIDTH} ${GAUGE_HEIGHT}`} className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="footer-gauge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" className="text-primary" stopColor="currentColor" />
          <stop offset="100%" className="text-ember" stopColor="currentColor" />
        </linearGradient>
        <radialGradient id="footer-hub-glow">
          <stop offset="0%" className="text-primary" stopColor="currentColor" stopOpacity="0.5" />
          <stop offset="100%" className="text-primary" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <filter id="footer-neon" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {/* The lit arc, drawn wide, reveals the orange ticks up to the current boost. */}
        <mask id="footer-lit">
          <motion.path d={GAUGE_ARC} fill="none" stroke="white" strokeWidth="140" style={{ pathLength: boost }} />
        </mask>
      </defs>

      <circle cx={GAUGE_CENTER.x} cy={GAUGE_CENTER.y} r="260" fill="url(#footer-hub-glow)" />

      <path d={GAUGE_ARC} fill="none" className="stroke-neutral-200 dark:stroke-neutral-800" strokeWidth="8" strokeLinecap="round" />
      <path d={redlineArc} fill="none" className="stroke-destructive/30" strokeWidth="8" />
      <motion.path d={GAUGE_ARC} fill="none" stroke="url(#footer-gauge)" strokeWidth="8" strokeLinecap="round" filter="url(#footer-neon)" style={{ pathLength: boost }} />

      {[false, true].map((isLit) => (
        <g key={String(isLit)} mask={isLit ? "url(#footer-lit)" : undefined}>
          {GAUGE_TICKS.map(({ fraction, isMajor, isRedline, from, to, label }) => {
            return (
              <g key={fraction}>
                <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} strokeWidth={isMajor ? 4 : 2} strokeLinecap="round" className={tickClass(isLit, isRedline)} />
                {label && (
                  <text x={label.x} y={label.y} textAnchor="middle" dominantBaseline="middle" className={`font-sans text-[22px] font-bold ${isLit ? "fill-foreground" : "fill-muted-foreground/50"}`}>
                    {label.text}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      ))}

      <motion.line x1={GAUGE_CENTER.x} y1={GAUGE_CENTER.y} x2={needleX} y2={needleY} className="stroke-primary" strokeWidth="6" strokeLinecap="round" filter="url(#footer-neon)" />
      <circle cx={GAUGE_CENTER.x} cy={GAUGE_CENTER.y} r="22" className="fill-card stroke-primary" strokeWidth="5" />
    </svg>
  );
};

export default FooterGauge;
