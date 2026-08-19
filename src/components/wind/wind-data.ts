export type WindFlowPattern = "steady" | "turbulent";
export type WindDirection = "ltr" | "rtl";
export type FlapModeId = "capture" | "relief" | "safety";

export const flowPatterns: Array<{
  id: WindFlowPattern;
  label: string;
  note: string;
}> = [
  {
    id: "steady",
    label: "Steady",
    note: "Clean visual flow for understanding the rotor response.",
  },
  {
    id: "turbulent",
    label: "Turbulent",
    note: "Adds visual cross-flow variation to represent an urban wind corridor.",
  },
];

export const flapModes: Array<{
  id: FlapModeId;
  index: string;
  label: string;
  shortLabel: string;
  angle: number;
  provenance: "R&D CONCEPT";
  description: string;
}> = [
  {
    id: "capture",
    index: "01",
    label: "Power capture",
    shortLabel: "CAPTURE",
    angle: 2,
    provenance: "R&D CONCEPT",
    description:
      "The trailing panel remains close to the main airfoil so the blade behaves like a conventional lifting section during a favourable part of the rotation.",
  },
  {
    id: "relief",
    index: "02",
    label: "Drag relief",
    shortLabel: "RELIEF",
    angle: 18,
    provenance: "R&D CONCEPT",
    description:
      "The panel is allowed to deflect within a controlled travel range when aerodynamic loading becomes unfavourable, with the research goal of reducing opposing torque.",
  },
  {
    id: "safety",
    index: "03",
    label: "Overspeed unload",
    shortLabel: "SAFETY",
    angle: 34,
    provenance: "R&D CONCEPT",
    description:
      "The same passive architecture is being explored as an aerodynamic unloading state at excessive rotor speed. Transition thresholds still require mechanical testing.",
  },
];

export const windArchitecture = [
  {
    step: "01",
    label: "Adaptive rotor",
    provenance: "PROTOTYPE / R&D",
    description:
      "A vertical-axis rotor provides the physical platform; the next-generation research focus is the passively controlled trailing-panel mechanism.",
  },
  {
    step: "02",
    label: "Low-drag direct drive",
    provenance: "R&D TARGET",
    description:
      "Generator matching is treated as a startup-torque problem first. Low cogging and low bearing drag are priorities before any headline wattage.",
  },
  {
    step: "03",
    label: "Protected DC stage",
    provenance: "CONCEPT",
    description:
      "Rectification, DC conditioning and protection sit inside the serviceable wall module rather than beside publicly accessible rotating hardware.",
  },
  {
    step: "04",
    label: "EnerVerse Energy Hub",
    provenance: "CONCEPT",
    description:
      "Conditioned wind generation joins Solar and Smart Tile as a parallel input for storage, routing and selected park loads.",
  },
] as const;

export const evidenceItems = [
  {
    title: "Physical rotor",
    status: "PROTOTYPE",
    note: "A fabricated flapping-panel turbine prototype exists, establishing that the project has progressed beyond CAD-only development.",
  },
  {
    title: "Industrial design",
    status: "DOCUMENTED",
    note: "Project documentation records a registered industrial design for the Flapping Panel Turbine. It does not by itself prove aerodynamic performance.",
  },
  {
    title: "Flap advantage",
    status: "UNVERIFIED",
    note: "The adaptive mechanism must still beat an equivalent fixed-blade reference rotor in controlled A/B testing.",
  },
  {
    title: "Electrical power curve",
    status: "PENDING TEST",
    note: "Rated output, cut-in behaviour, vibration and acoustic performance remain measurement tasks, not finished claims.",
  },
] as const;

export const validationKpis = [
  "Starting torque",
  "Electrical cut-in",
  "Power coefficient",
  "Electrical power curve",
  "Vibration response",
] as const;

export const developmentTargets = [
  {
    label: "Self-start",
    value: "≤ 3 m/s",
    note: "DEVELOPMENT TARGET · not measured performance",
  },
  {
    label: "Starting torque",
    value: "≥ 15%",
    note: "TARGET improvement vs equal-area fixed reference",
  },
  {
    label: "Net energy",
    value: "≥ 10%",
    note: "TARGET across the selected A/B test range",
  },
] as const;

export const deploymentFeatures = [
  {
    title: "Wind guidance cap",
    description:
      "The park wall becomes part of the airflow architecture, with curved or angled geometry investigated through CFD and physical comparison testing.",
  },
  {
    title: "Replaceable cartridge",
    description:
      "Rotor, shaft, bearings and generation hardware are packaged as a removable service module instead of forcing maintenance beside the public walkway.",
  },
  {
    title: "Concealed electrical bay",
    description:
      "Conditioning, protection and monitoring equipment remain behind the public-facing wall envelope for cleaner access control and weather protection.",
  },
] as const;

export const credibilityRules = [
  "Do not present 400 W, ultra-low-speed efficiency, zero-noise or low LCOE as proven facts without the corresponding test evidence.",
  "Simulator values describe a visual model. They are not live wind telemetry, CFD results or a measured turbine power curve.",
  "The central research question is whether the passive flap improves useful rotor behaviour versus an equal-area fixed-blade control.",
] as const;
