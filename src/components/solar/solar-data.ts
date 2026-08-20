export type SolarSkyMode = "clear" | "hazy" | "cloudy";

export const skyModes: Array<{
  id: SolarSkyMode;
  label: string;
  factor: number;
  note: string;
}> = [
  {
    id: "clear",
    label: "Clear",
    factor: 1,
    note: "Reference demo condition",
  },
  {
    id: "hazy",
    label: "Hazy",
    factor: 0.72,
    note: "Reduced demo irradiance factor",
  },
  {
    id: "cloudy",
    label: "Cloudy",
    factor: 0.42,
    note: "Diffuse / low-input demo condition",
  },
];

export const solarArchitecture = [
  {
    step: "01",
    label: "PV module",
    provenance: "PROTOTYPE",
    description:
      "The physical prototype demonstrates photovoltaic generation with visible power-conditioning and monitoring hardware.",
  },
  {
    step: "02",
    label: "Thermal interface",
    provenance: "CONCEPT",
    description:
      "A heat-spreader and cooling-channel layer are being explored to reduce temperature-driven electrical losses.",
  },
  {
    step: "03",
    label: "Protected control module",
    provenance: "CONCEPT",
    description:
      "Sensors, MPPT / DC optimization and communications are kept in a serviceable protected module rather than buried inside the hot laminate stack.",
  },
  {
    step: "04",
    label: "EnerVerse Energy Hub",
    provenance: "CONCEPT",
    description:
      "Conditioned DC generation joins Tile and Wind as a parallel source for storage, distribution and selected park loads.",
  },
] as const;

export const deploymentUses = [
  "Shaded public seating",
  "Walkway roofing",
  "EV / e-bike charging shade",
  "Rain-collection structure",
] as const;

export const credibilityRules = [
  "Prototype evidence is shown separately from future deployment visuals.",
  "Simulator values are marked SIMULATION and are not presented as live weather or field telemetry.",
  "Cooling is treated as useful only when recovered electrical benefit exceeds cooling-system energy and cost.",
] as const;
