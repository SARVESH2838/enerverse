export type FlowSourceId = "tile" | "solar" | "wind";
export type FlowScenarioId =
  | "balanced"
  | "sunny"
  | "windy"
  | "busy"
  | "night";

export type FlowScenario = {
  id: FlowScenarioId;
  label: string;
  shortLabel: string;
  description: string;
  demand: number;
  sources: Record<FlowSourceId, number>;
};

export const flowSources = [
  {
    id: "tile" as const,
    label: "Smart Tile",
    input: "Human movement",
    provenance: "PROTOTYPE",
    route: "/tile",
    note: "Activity-dependent local input represented by the Smart Tile prototype.",
  },
  {
    id: "solar" as const,
    label: "Solar",
    input: "Sunlight",
    provenance: "PROTOTYPE + SIMULATION",
    route: "/solar",
    note: "Physical prototype plus a modeled daytime solar response.",
  },
  {
    id: "wind" as const,
    label: "Wind",
    input: "Urban airflow",
    provenance: "R&D + SIMULATION",
    route: "/wind",
    note: "Adaptive WindWall research represented without a fabricated power curve.",
  },
] as const;

export const flowScenarios: FlowScenario[] = [
  {
    id: "balanced",
    label: "Balanced park day",
    shortLabel: "BALANCED",
    description:
      "A neutral demonstration state with all three sources available and ordinary public-space demand.",
    demand: 58,
    sources: { tile: 45, solar: 68, wind: 42 },
  },
  {
    id: "sunny",
    label: "Sunny daytime",
    shortLabel: "SUNNY DAY",
    description:
      "Solar becomes the dominant modeled source while wind and pedestrian activity remain variable contributors.",
    demand: 52,
    sources: { tile: 38, solar: 92, wind: 28 },
  },
  {
    id: "windy",
    label: "Cloudy + windy",
    shortLabel: "CLOUDY + WINDY",
    description:
      "Solar availability falls while the modeled wind contribution increases, illustrating source complementarity.",
    demand: 55,
    sources: { tile: 34, solar: 26, wind: 88 },
  },
  {
    id: "busy",
    label: "Busy walkway",
    shortLabel: "BUSY WALKWAY",
    description:
      "Pedestrian activity rises and the Smart Tile pathway becomes more visible within the overall source mix.",
    demand: 72,
    sources: { tile: 90, solar: 62, wind: 44 },
  },
  {
    id: "night",
    label: "Night operation",
    shortLabel: "NIGHT MODE",
    description:
      "Solar is unavailable. Wind and activity remain resource-dependent while storage demonstrates temporal buffering.",
    demand: 66,
    sources: { tile: 30, solar: 0, wind: 48 },
  },
];

export const hubStages = [
  {
    index: "01",
    label: "Source conditioning",
    note: "Each source needs its own safe electrical interface before sharing a common energy layer.",
  },
  {
    index: "02",
    label: "Common DC energy layer",
    note: "The Energy Hub is represented as the aggregation point, without fixing an unverified system voltage.",
  },
  {
    index: "03",
    label: "Storage + routing",
    note: "Generation and demand are decoupled in time through a conceptual storage and distribution layer.",
  },
  {
    index: "04",
    label: "Priority park loads",
    note: "Lighting, sensing, information and control services receive energy according to operating priorities.",
  },
] as const;

export const parkLoads = [
  {
    label: "Safety lighting",
    priority: "PRIORITY 1",
    note: "Pathway and emergency illumination are treated as essential public-space services.",
  },
  {
    label: "Sensors + control",
    priority: "PRIORITY 2",
    note: "Environmental sensing, control electronics and communications remain lightweight operational loads.",
  },
  {
    label: "Information systems",
    priority: "PRIORITY 3",
    note: "Displays and public information services can be reduced before essential safety loads.",
  },
] as const;

export const credibilityRules = [
  "Source levels are normalized simulation indices, not measured watts or kilowatt-hours.",
  "Storage state is a qualitative control response, not live battery telemetry.",
  "Each physical technology keeps its own provenance: prototype, bench/R&D, calculated, simulation or concept.",
  "The Flow experience explains integration logic; it does not replace electrical design, protection studies or hardware validation.",
] as const;
