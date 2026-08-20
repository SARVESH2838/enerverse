export type SmartParkConfig = {
  name: string;
  latitude: number;
  longitude: number;
  radiusMeters: number;
  maxAccuracyMeters: number;
};

function readFiniteNumber(value: string | undefined): number | null {
  if (!value?.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function getSmartParkConfig(): SmartParkConfig | null {
  const latitude = readFiniteNumber(process.env.ENERVERSE_SMART_PARK_LAT);
  const longitude = readFiniteNumber(process.env.ENERVERSE_SMART_PARK_LNG);

  if (
    latitude === null ||
    longitude === null ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    return null;
  }

  const radiusMeters = readFiniteNumber(process.env.ENERVERSE_SMART_PARK_RADIUS_M) ?? 60;
  const maxAccuracyMeters =
    readFiniteNumber(process.env.ENERVERSE_SMART_PARK_MAX_ACCURACY_M) ?? 35;

  return {
    name: process.env.ENERVERSE_SMART_PARK_NAME?.trim() || "EnerVerse Smart Park",
    latitude,
    longitude,
    radiusMeters: clamp(radiusMeters, 15, 500),
    maxAccuracyMeters: clamp(maxAccuracyMeters, 10, 100),
  };
}
