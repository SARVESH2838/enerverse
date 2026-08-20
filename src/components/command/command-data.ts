export type CommandNodeId =
  | "tile"
  | "solar"
  | "wind"
  | "hub"
  | "storage"
  | "loads";

export type CommandNode = {
  id: CommandNodeId;
  label: string;
  shortLabel: string;
  status: string;
  evidence: string;
  dataMode: string;
  role: string;
  detail: string;
  source: string;
  route: string;
  routeLabel: string;
  left: number;
  top: number;
};

export const commandNodes: CommandNode[] = [
  {
    id: "tile",
    label: "Smart Tile",
    shortLabel: "TILE",
    status: "AVAILABLE",
    evidence: "PHYSICAL PROTOTYPE",
    dataMode: "NO LIVE TELEMETRY",
    role: "Human-movement energy input",
    detail:
      "Represents the Smart Tile pathway as a local activity-dependent source inside the wider park architecture.",
    source: "Smart Tile prototype",
    route: "/tile",
    routeLabel: "Open Smart Tile experience",
    left: 51,
    top: 72,
  },
  {
    id: "solar",
    label: "Solar System",
    shortLabel: "SOLAR",
    status: "AVAILABLE",
    evidence: "PHYSICAL PROTOTYPE",
    dataMode: "SIMULATION",
    role: "Daytime renewable input",
    detail:
      "Combines the physical solar demonstrator with a modeled canopy deployment and sunlight-response experience.",
    source: "Solar prototype + modeled deployment",
    route: "/solar",
    routeLabel: "Open Solar experience",
    left: 50,
    top: 52,
  },
  {
    id: "wind",
    label: "Adaptive Wind System",
    shortLabel: "WIND",
    status: "R&D",
    evidence: "BENCH TEST",
    dataMode: "SIMULATION",
    role: "Complementary urban-wind input",
    detail:
      "Represents the adaptive flapping WindWall research architecture without converting R&D targets into claimed field performance.",
    source: "Bench-tested hardware + R&D model",
    route: "/wind",
    routeLabel: "Open Wind experience",
    left: 78,
    top: 17,
  },
  {
    id: "hub",
    label: "Energy Hub",
    shortLabel: "HUB",
    status: "READY",
    evidence: "SYSTEM ARCHITECTURE",
    dataMode: "SIMULATION",
    role: "Aggregation, conditioning and routing boundary",
    detail:
      "The Energy Hub is the conceptual system boundary where independent source interfaces converge before storage and priority-load routing.",
    source: "Unified Energy Flow architecture",
    route: "/flow#hub",
    routeLabel: "Inspect Energy Hub flow",
    left: 49,
    top: 23,
  },
  {
    id: "storage",
    label: "Storage Layer",
    shortLabel: "STORAGE",
    status: "CONCEPT MODE",
    evidence: "DEPLOYMENT CONCEPT",
    dataMode: "CONCEPT",
    role: "Temporal buffering and distribution support",
    detail:
      "Represents the time-shifting layer between variable renewable availability and useful park services. No battery SOC is presented as live data.",
    source: "Smart Park deployment architecture",
    route: "/flow#hub",
    routeLabel: "See storage logic",
    left: 76,
    top: 48,
  },
  {
    id: "loads",
    label: "Park Loads",
    shortLabel: "LOADS",
    status: "CONNECTED",
    evidence: "DEPLOYMENT CONCEPT",
    dataMode: "SIMULATION",
    role: "Priority public-space services",
    detail:
      "Represents safety lighting, sensing, control electronics and information services as the useful destination of the energy system.",
    source: "Priority-load model",
    route: "/flow#loads",
    routeLabel: "Inspect load priorities",
    left: 18,
    top: 48,
  },
];

export const operationsLayers = [
  {
    index: "01",
    label: "Source layer",
    value: "3 represented inputs",
    note: "Smart Tile, Solar and Wind remain separate technologies with separate evidence levels.",
  },
  {
    index: "02",
    label: "Network layer",
    value: "Unified routing model",
    note: "The Energy Hub connects independent source interfaces to storage and public-space loads.",
  },
  {
    index: "03",
    label: "Storage layer",
    value: "Concept state",
    note: "The current demo explains buffering logic without inventing live battery capacity or SOC.",
  },
  {
    index: "04",
    label: "Load layer",
    value: "Priority routing",
    note: "Safety lighting, sensors/control and information systems are modeled as tiered park services.",
  },
] as const;

export const provenanceClasses = [
  {
    label: "LIVE HARDWARE",
    state: "FUTURE MODE",
    note: "Reserved for validated device telemetry once real sensors and interfaces are connected.",
  },
  {
    label: "BENCH TEST",
    state: "EVIDENCE",
    note: "Used when a physical system has been exercised in a controlled prototype or test setting.",
  },
  {
    label: "CALCULATED",
    state: "ENGINEERING",
    note: "Reserved for transparent calculations whose inputs, assumptions and equations are known.",
  },
  {
    label: "SIMULATION",
    state: "DEMO ACTIVE",
    note: "Interactive UI states and scenario behavior that illustrate system logic rather than measured output.",
  },
  {
    label: "CONCEPT",
    state: "ARCHITECTURE",
    note: "Future park deployment, storage and infrastructure representations that have not yet become field systems.",
  },
] as const;

export const telemetryPath = [
  {
    index: "01",
    label: "Physical systems",
    note: "Tile, solar, wind, storage and park-load devices produce real signals only when instrumented.",
  },
  {
    index: "02",
    label: "Validation layer",
    note: "Device identity, timestamps, units, limits and plausibility checks protect the data pipeline.",
  },
  {
    index: "03",
    label: "Data service",
    note: "A future API/database layer can persist validated telemetry and make it available to the park software.",
  },
  {
    index: "04",
    label: "Command Centre",
    note: "Only validated live data should replace the current qualitative demo states.",
  },
] as const;

export const participationPreview = [
  "Step activity",
  "Participation record",
  "EnerPoints",
  "Reward wallet",
] as const;
