/** Points taken from `commonDescription`, shown as the facts strip on make pages. */
export const CARTRIDGE_FACTS = [
  {
    icon: "factory",
    title: "UK-manufactured cartridges",
    text: "Built to the highest standards as a direct replacement for old and worn cartridges.",
  },
  {
    icon: "gauge",
    title: "High-speed balanced",
    text: "Each cartridge is high-speed balanced.",
  },
  {
    icon: "droplets",
    title: "Fixes leaks and internal damage",
    text: "Resolves leaking seals and internal damage without buying a new or used turbo.",
  },
  {
    icon: "stethoscope",
    title: "Diagnose first",
    text: "Check for boost leaks, failed wastegates and the cause of failure for a lasting repair.",
  },
] as const;

export type CartridgeFactIcon = (typeof CARTRIDGE_FACTS)[number]["icon"];
