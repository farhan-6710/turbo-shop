/** Geometry for the footer's boost gauge: a 180° arc over the wordmark, drawn in a 1000×520 viewBox. */
export const GAUGE_WIDTH = 1000;
export const GAUGE_HEIGHT = 520;
export const GAUGE_CENTER = { x: 500, y: 500 };
export const GAUGE_RADIUS = 470;
export const MAX_PSI = 30;
/** Where the needle rests once the footer is in view (same fill as the hero gauge). */
export const RESTING_BOOST = 0.82;
/** From here up, ticks are the redline. */
export const REDLINE = 0.86;

const TICK_COUNT = 31;
const MAJOR_EVERY = 5;
const LABEL_INSET = 62;

/** Rounded so server and client render identical attributes (avoids hydration mismatches). */
const round = (value: number) => Math.round(value * 100) / 100;

/** A point on a circle around the gauge centre; 0 boost is 180° (left), full boost 360° (right). */
export const pointAt = (radius: number, fraction: number) => {
  const rad = Math.PI + fraction * Math.PI;
  return { x: round(GAUGE_CENTER.x + radius * Math.cos(rad)), y: round(GAUGE_CENTER.y + radius * Math.sin(rad)) };
};

const start = pointAt(GAUGE_RADIUS, 0);
const end = pointAt(GAUGE_RADIUS, 1);
export const GAUGE_ARC = `M${start.x},${start.y} A${GAUGE_RADIUS},${GAUGE_RADIUS} 0 0 1 ${end.x},${end.y}`;

export interface GaugeTick {
  fraction: number;
  isMajor: boolean;
  isRedline: boolean;
  from: { x: number; y: number };
  to: { x: number; y: number };
  label: { x: number; y: number; text: string } | null;
}

export const GAUGE_TICKS: GaugeTick[] = Array.from({ length: TICK_COUNT }, (_, index) => {
  const fraction = index / (TICK_COUNT - 1);
  const isMajor = index % MAJOR_EVERY === 0;
  const label = pointAt(GAUGE_RADIUS - LABEL_INSET, fraction);
  return {
    fraction,
    isMajor,
    isRedline: fraction >= REDLINE,
    from: pointAt(GAUGE_RADIUS - (isMajor ? 34 : 20), fraction),
    to: pointAt(GAUGE_RADIUS - 8, fraction),
    label: isMajor ? { ...label, text: String(Math.round(fraction * MAX_PSI)) } : null,
  };
});
