export type ParkZoneId =
  | "park"
  | "wind"
  | "control"
  | "solar"
  | "storage"
  | "path";

export type ParkZone = {
  id: ParkZoneId;
  label: string;
  status: string;
  detail: string;
  source: string;
  left: number;
  top: number;
};

export const parkZones: ParkZone[] = [
  {
    id: "park",
    label: "Public park",
    status: "CONCEPT",
    detail:
      "Landscaped public space connects community use with visible clean-energy infrastructure.",
    source: "Smart Park deployment concept",
    left: 18,
    top: 48,
  },
  {
    id: "wind",
    label: "Wind array",
    status: "CONCEPT",
    detail:
      "Bench-tested wind hardware is represented here in its planned pillar-mounted park deployment.",
    source: "Bench-tested hardware / concept layout",
    left: 78,
    top: 17,
  },
  {
    id: "control",
    label: "Control Centre",
    status: "CONCEPT",
    detail:
      "The central building coordinates generation, storage, park loads and system visibility in the deployment model.",
    source: "Smart Park deployment concept",
    left: 49,
    top: 23,
  },
  {
    id: "solar",
    label: "Solar field",
    status: "PROTOTYPE",
    detail:
      "The solar prototype informs the wider roof-and-forecourt solar deployment shown in the park master plan.",
    source: "Physical prototype / concept placement",
    left: 50,
    top: 52,
  },
  {
    id: "storage",
    label: "Energy storage",
    status: "CONCEPT",
    detail:
      "The service zone represents conditioned storage and distribution for selected park loads.",
    source: "Smart Park deployment concept",
    left: 76,
    top: 48,
  },
  {
    id: "path",
    label: "Smart pathway",
    status: "PROTOTYPE",
    detail:
      "The interactive pathway represents the Smart Tile system as a visible human-movement energy input.",
    source: "Smart Tile prototype / protected innovation",
    left: 51,
    top: 72,
  },
];

export type EnergySystemId = "tile" | "solar" | "wind";

export type EnergySystem = {
  id: EnergySystemId;
  input: string;
  label: string;
  status: string;
  description: string;
  path: string;
  href?: string;
};

export const energySystems: EnergySystem[] = [
  {
    id: "tile",
    input: "Human movement",
    label: "Smart Tile",
    status: "PROTOTYPE",
    description:
      "A modular pathway concept explores how footsteps can become a local electrical input within the wider park ecosystem.",
    path: "Movement → Energy hub → Park",
    href: "/tile",
  },
  {
    id: "solar",
    input: "Sunlight",
    label: "Solar module",
    status: "PROTOTYPE",
    description:
      "The physical solar prototype informs a larger canopy and forecourt deployment for daytime renewable generation.",
    path: "Solar → Energy hub → Park",
    href: "/solar",
  },
  {
    id: "wind",
    input: "Urban wind",
    label: "Wind system",
    status: "BENCH TEST",
    description:
      "The turbine hardware has been tested; its pillar-mounted placement inside the Smart Park remains a deployment concept.",
    path: "Wind → Energy hub → Park",
    href: "/wind",
  },
];

export type EvidenceItemId = "tile" | "solar" | "wind" | "park-model";

export type EvidenceItem = {
  id: EvidenceItemId;
  name: string;
  status: string;
  note: string;
};

export const evidenceItems: EvidenceItem[] = [
  {
    id: "tile",
    name: "Smart Tile",
    status: "PROTOTYPE",
    note: "Physical prototype supporting the human-movement pathway concept.",
  },
  {
    id: "solar",
    name: "Solar module",
    status: "PROTOTYPE",
    note: "Physical prototype supporting the wider solar deployment concept.",
  },
  {
    id: "wind",
    name: "Wind turbine hardware",
    status: "BENCH TEST",
    note: "Working turbine prototype tested before park-scale placement.",
  },
  {
    id: "park-model",
    name: "3D-printed park",
    status: "PROTOTYPE",
    note: "Physical master-plan model showing the integrated ecosystem layout.",
  },
];

export const commandStates = [
  {
    label: "Energy inputs",
    value: "Connected",
    note: "Tile, solar and wind represented as parallel sources",
  },
  {
    label: "Energy hub",
    value: "Ready",
    note: "Unified aggregation and routing concept",
  },
  {
    label: "Storage layer",
    value: "Concept mode",
    note: "Demonstration state, not live battery telemetry",
  },
  {
    label: "Park loads",
    value: "Demo routing",
    note: "Lighting, information and selected public-space services",
  },
] as const;
