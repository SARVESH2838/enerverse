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

export interface GreenWalkNativePlugin {
  getStatus(): Promise<GreenWalkNativeStatus>;
  startSession(): Promise<GreenWalkSessionResult>;
  stopSession(): Promise<GreenWalkSessionResult>;
  getSession(): Promise<GreenWalkSessionResult>;
  addListener(
    eventName: "stepUpdate",
    listenerFunc: (event: GreenWalkStepUpdate) => void,
  ): Promise<PluginListenerHandle>;
}

const GreenWalkNative = registerPlugin<GreenWalkNativePlugin>("GreenWalkNative");

export default GreenWalkNative;
