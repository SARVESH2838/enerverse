"use client";

import { useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";

import GreenWalkNative, {
  type GreenWalkNativeStatus,
} from "@/lib/mobile/green-walk-native";

import styles from "./NativeStepProbe.module.css";

type ProbeState = "idle" | "starting" | "active" | "error";

export default function NativeStepProbe() {
  const [native, setNative] = useState(false);
  const [status, setStatus] = useState<GreenWalkNativeStatus | null>(null);
  const [probeState, setProbeState] = useState<ProbeState>("idle");
  const [steps, setSteps] = useState(0);
  const [message, setMessage] = useState(
    "This is a native bridge diagnostic only. EnerPoints still use the frozen web-demo logic until park verification is connected.",
  );

  useEffect(() => {
    const isNative = Capacitor.isNativePlatform();
    setNative(isNative);

    if (!isNative) {
      return;
    }

    let listener: Awaited<ReturnType<typeof GreenWalkNative.addListener>> | null = null;
    let disposed = false;

    const boot = async () => {
      try {
        const nativeStatus = await GreenWalkNative.getStatus();
        if (!disposed) setStatus(nativeStatus);

        listener = await GreenWalkNative.addListener("stepUpdate", (event) => {
          if (!disposed) {
            setSteps(event.sessionSteps);
            setProbeState("active");
          }
        });
      } catch (error) {
        if (!disposed) {
          setProbeState("error");
          setMessage(
            error instanceof Error
              ? error.message
              : "The Android step bridge could not be reached.",
          );
        }
      }
    };

    void boot();

    return () => {
      disposed = true;
      void listener?.remove();
    };
  }, []);

  if (!native) {
    return null;
  }

  const start = async () => {
    setProbeState("starting");
    setMessage("Requesting Android activity permission and starting the physical step sensor...");

    try {
      const result = await GreenWalkNative.startSession();
      setSteps(result.sessionSteps);
      setProbeState("active");
      setMessage(
        `Native ${result.sensorMode} sensor is active. Walk with the phone and confirm this counter changes.`,
      );
    } catch (error) {
      setProbeState("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "The native step session could not be started.",
      );
    }
  };

  const stop = async () => {
    try {
      const result = await GreenWalkNative.stopSession();
      setSteps(result.sessionSteps);
      setProbeState("idle");
      setMessage("Native sensor test stopped. The recorded probe steps remain visible for verification.");
    } catch (error) {
      setProbeState("error");
      setMessage(
        error instanceof Error ? error.message : "The native step session could not be stopped.",
      );
    }
  };

  return (
    <section className={styles.probe} aria-label="Android step sensor diagnostic">
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>ANDROID NATIVE BRIDGE / STAGE 1</p>
          <h3>Physical step sensor test</h3>
        </div>
        <span className={styles.badge}>REAL DEVICE DATA</span>
      </div>

      <div className={styles.metrics}>
        <div className={styles.metric}>
          <small>Sensor</small>
          <strong>{status?.available ? "Available" : status ? "Unavailable" : "Checking..."}</strong>
        </div>
        <div className={styles.metric}>
          <small>Mode</small>
          <strong>{status?.sensorMode ?? "Detecting"}</strong>
        </div>
        <div className={styles.metric}>
          <small>Probe steps</small>
          <strong>{steps.toLocaleString()}</strong>
        </div>
      </div>

      <div className={styles.controls}>
        <button
          className={styles.primary}
          type="button"
          onClick={start}
          disabled={!status?.available || probeState === "starting" || probeState === "active"}
        >
          {probeState === "starting" ? "Starting sensor..." : "Start physical step test"}
        </button>
        <button
          className={styles.secondary}
          type="button"
          onClick={stop}
          disabled={probeState !== "active"}
        >
          Stop sensor test
        </button>
      </div>

      <p className={styles.message}>{message}</p>
    </section>
  );
}
