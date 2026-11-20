import { IMAGES } from "@/constants/images";

export interface UniversalPart {
  id: number;
  name: string;
  imgPath: string;
  summary: string;
  /** Short points shown as a list under the summary; empty for parts described in prose only. */
  points: string[];
}

/** Universal part families on `/universal-products`, served by `GET /api/tabsData`. */
export const UNIVERSAL_PARTS: UniversalPart[] = [
  {
    id: 1,
    name: "Turbo Chargers",
    imgPath: IMAGES.products.placeholder,
    summary:
      "Turbochargers increase an engine's power by forcing more air into the combustion chamber. Here's how they work:",
    points: ["Intake of air", "Exhaust gas flow", "Turbine and compressor", "Compression of air"],
  },
  {
    id: 2,
    name: "Wastegates",
    imgPath: IMAGES.products.placeholder,
    summary: "Wastegates regulate how much exhaust gas flows into the turbine of the turbocharger.",
    points: ["Exhaust gas flow control", "Boost pressure regulation", "Preventing overboost", "Actuation mechanisms"],
  },
  {
    id: 3,
    name: "Blow Off Valves",
    imgPath: IMAGES.products.placeholder,
    summary:
      "Blow-off valves release excess boost pressure when the throttle suddenly closes. Diverting that air back into the intake, instead of forcing it back through the turbo, reduces stress on the bearings and compressor wheel, prolongs the turbo's life and protects against costly repairs.",
    points: [],
  },
  {
    id: 4,
    name: "Clamp Hoses",
    imgPath: IMAGES.products.placeholder,
    summary:
      "Turbo clamp hoses are made from heat-resistant silicone or reinforced rubber to handle the temperatures and boost pressures of a turbocharged engine. They connect the turbocharger, intercooler, intake manifold and wastegate without leaking or collapsing.",
    points: [],
  },
];
