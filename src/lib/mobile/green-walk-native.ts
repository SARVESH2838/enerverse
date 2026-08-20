import { registerPlugin, type PluginListenerHandle } from "@capacitor/core";

export type GreenWalkStepUpdate = {
  sessionSteps: number;
  sensorMode: "detector" | "counter";
};

export type GreenWalkNativeStatus = {
  available: boolean;
  sensorMode: "detector" | "counter" | "none";
};

export type GreenWalkSessionResult = {
  active: boolean;
  sessionSteps: number;
  sensorMode: "detector" | "counter";
};

export type SmartParkVerificationOptions = {
  latitude: number;
  longitude: number;
  radiusMeters: number;
  maxAccuracyMeters: number;
};

export type SmartParkVerificationStatus = {
  active: boolean;
  hasFix: boolean;
  insidePark: boolean;
  distanceMeters?: number;
  accuracyMeters?: number;
  radiusMeters: number;
  provider?: string;
  updatedAtEpochMs?: number;
};

export interface GreenWalkNativePlugin {
  getStatus(): Promise<GreenWalkNativeStatus>;
  startSession(): Promise<GreenWalkSessionResult>;
  stopSession(): Promise<GreenWalkSessionResult>;
  getSession(): Promise<GreenWalkSessionResult>;

  startParkVerification(
    options: SmartParkVerificationOptions,
  ): Promise<SmartParkVerificationStatus>;
  stopParkVerification(): Promise<SmartParkVerificationStatus>;
  getParkVerification(): Promise<SmartParkVerificationStatus>;

  addListener(
    eventName: "stepUpdate",
    listenerFunc: (event: GreenWalkStepUpdate) => void,
  ): Promise<PluginListenerHandle>;
  addListener(
    eventName: "parkStatus",
    listenerFunc: (event: SmartParkVerificationStatus) => void,
  ): Promise<PluginListenerHandle>;
}

const GreenWalkNative = registerPlugin<GreenWalkNativePlugin>("GreenWalkNative");

export default GreenWalkNative;
