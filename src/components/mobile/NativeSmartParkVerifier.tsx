"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Capacitor } from "@capacitor/core";

import GreenWalkNative, {
  type GreenWalkNativeStatus,
  type SmartParkVerificationStatus,
} from "@/lib/mobile/green-walk-native";
import type { SmartParkConfig } from "@/lib/mobile/smart-park-config";

import styles from "./NativeSmartParkVerifier.module.css";

type VerificationState = "idle" | "starting" | "active" | "error";

const emptyParkStatus: SmartParkVerificationStatus = {
  active: false,
  hasFix: false,
  insidePark: false,
  radiusMeters: 0,
};

function formatMeters(value: number | undefined) {
  if (value === undefined || !Number.isFinite(value)) return "Waiting";
  if (value < 1000) return `${Math.round(value)} m`;
  return `${(value / 1000).toFixed(1)} km`;
}

export default function NativeSmartParkVerifier({
  config,
}: {
  config: SmartParkConfig | null;
}) {
  const [native, setNative] = useState(false);
  const [sensorStatus, setSensorStatus] = useState<GreenWalkNativeStatus | null>(null);
  const [parkStatus, setParkStatus] = useState<SmartParkVerificationStatus>(emptyParkStatus);
  const [state, setState] = useState<VerificationState>("idle");
  const [physicalSteps, setPhysicalSteps] = useState(0);
  const [eligibleParkSteps, setEligibleParkSteps] = useState(0);
  const [message, setMessage] = useState(
    "Start verification only when you are ready to test the configured Smart Park zone on the real Android device.",
  );

  const parkRef = useRef<SmartParkVerificationStatus>(emptyParkStatus);
  const lastPhysicalStepsRef = useRef(0);

  useEffect(() => {
    const isNative = Capacitor.isNativePlatform();
    setNative(isNative);

    if (!isNative) return;

    let stepListener: Awaited<ReturnType<typeof GreenWalkNative.addListener>> | null = null;
    let parkListener: Awaited<ReturnType<typeof GreenWalkNative.addListener>> | null = null;
    let disposed = false;

    const boot = async () => {
      try {
        const [nativeStatus, currentPark] = await Promise.all([
          GreenWalkNative.getStatus(),
          GreenWalkNative.getParkVerification(),
        ]);

        if (disposed) return;
        setSensorStatus(nativeStatus);
        setParkStatus(currentPark);
        parkRef.current = currentPark;

        stepListener = await GreenWalkNative.addListener("stepUpdate", (event) => {
          if (disposed) return;

          const nextSteps = Math.max(0, event.sessionSteps);
          const delta = Math.max(0, nextSteps - lastPhysicalStepsRef.current);
          lastPhysicalStepsRef.current = nextSteps;
          setPhysicalSteps(nextSteps);

          if (delta > 0 && parkRef.current.hasFix && parkRef.current.insidePark) {
            setEligibleParkSteps((current) => current + delta);
          }
        });

        parkListener = await GreenWalkNative.addListener("parkStatus", (event) => {
          if (disposed) return;
          parkRef.current = event;
          setParkStatus(event);
        });
      } catch (error) {
        if (!disposed) {
          setState("error");
          setMessage(
            error instanceof Error
              ? error.message
              : "The Android Smart Park bridge could not be reached.",
          );
        }
      }
    };

    void boot();

    return () => {
      disposed = true;
      void stepListener?.remove();
      void parkListener?.remove();
    };
  }, []);

  const zoneLabel = useMemo(() => {
    if (!config) return "Not configured";
    if (!parkStatus.active) return "Ready";
    if (!parkStatus.hasFix) return "Locating";
    return parkStatus.insidePark ? "Inside park" : "Outside park";
  }, [config, parkStatus]);

  if (!native) return null;

  const start = async () => {
    if (!config) {
      setState("error");
      setMessage(
        "No Smart Park coordinates are configured on the deployed server. Add the ENERVERSE_SMART_PARK_* environment variables, redeploy, then retry.",
      );
      return;
    }

    setState("starting");
    setPhysicalSteps(0);
    setEligibleParkSteps(0);
    lastPhysicalStepsRef.current = 0;
    setMessage("Requesting foreground location and physical-activity permissions...");

    try {
      const locationResult = await GreenWalkNative.startParkVerification({
        latitude: config.latitude,
        longitude: config.longitude,
        radiusMeters: config.radiusMeters,
        maxAccuracyMeters: config.maxAccuracyMeters,
      });
      parkRef.current = locationResult;
      setParkStatus(locationResult);

      const stepResult = await GreenWalkNative.startSession();
      lastPhysicalStepsRef.current = stepResult.sessionSteps;
      setPhysicalSteps(stepResult.sessionSteps);
      setState("active");
      setMessage(
        "Verification is active. Steps qualify here only while Android has an accurate location fix inside the configured Smart Park zone.",
      );
    } catch (error) {
      void GreenWalkNative.stopParkVerification().catch(() => undefined);
      void GreenWalkNative.stopSession().catch(() => undefined);
      setState("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Smart Park verification could not be started.",
      );
    }
  };

  const stop = async () => {
    try {
      const [parkResult, stepResult] = await Promise.all([
        GreenWalkNative.stopParkVerification(),
        GreenWalkNative.stopSession(),
      ]);
      parkRef.current = parkResult;
      setParkStatus(parkResult);
      setPhysicalSteps(stepResult.sessionSteps);
      setState("idle");
      setMessage(
        "Smart Park verification stopped. Session totals remain visible for review; nothing has been converted into EnerPoints yet.",
      );
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error ? error.message : "The verification session could not be stopped.",
      );
    }
  };

  const statusTone =
    parkStatus.active && parkStatus.hasFix && parkStatus.insidePark
      ? styles.verified
      : parkStatus.active && parkStatus.hasFix
        ? styles.outside
        : styles.waiting;

  return (
    <section className={styles.verifier} aria-label="Android Smart Park verification">
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>ANDROID VERIFICATION / STAGE 2</p>
          <h3>Smart Park eligibility test</h3>
          <p className={styles.intro}>
            Real phone steps are combined with foreground location. A step becomes an eligible park step only while the device has a sufficiently accurate fix inside the configured EnerVerse Smart Park zone.
          </p>
        </div>
        <span className={`${styles.badge} ${statusTone}`}>{zoneLabel}</span>
      </div>

      <div className={styles.parkCard}>
        <div>
          <small>Configured park</small>
          <strong>{config?.name ?? "Server configuration required"}</strong>
        </div>
        <div>
          <small>Verification radius</small>
          <strong>{config ? `${Math.round(config.radiusMeters)} m` : "—"}</strong>
        </div>
        <div>
          <small>Location quality gate</small>
          <strong>{config ? `≤ ${Math.round(config.maxAccuracyMeters)} m` : "—"}</strong>
        </div>
      </div>

      <div className={styles.metrics}>
        <div className={styles.metric}>
          <small>Park zone</small>
          <strong>{zoneLabel}</strong>
        </div>
        <div className={styles.metric}>
          <small>Distance to park</small>
          <strong>{parkStatus.hasFix ? formatMeters(parkStatus.distanceMeters) : "Waiting"}</strong>
        </div>
        <div className={styles.metric}>
          <small>GPS accuracy</small>
          <strong>{parkStatus.hasFix ? formatMeters(parkStatus.accuracyMeters) : "Waiting"}</strong>
        </div>
        <div className={styles.metric}>
          <small>Physical steps</small>
          <strong>{physicalSteps.toLocaleString()}</strong>
        </div>
        <div className={`${styles.metric} ${styles.eligibleMetric}`}>
          <small>Eligible park steps</small>
          <strong>{eligibleParkSteps.toLocaleString()}</strong>
        </div>
        <div className={styles.metric}>
          <small>Step sensor</small>
          <strong>{sensorStatus?.available ? sensorStatus.sensorMode : sensorStatus ? "Unavailable" : "Checking"}</strong>
        </div>
      </div>

      <div className={styles.logic} aria-label="Current Green Walk verification logic">
        <div className={styles.logicNode}>
          <span>01</span>
          <strong>Real step</strong>
          <small>Android detector/counter</small>
        </div>
        <div className={styles.logicJoin}>+</div>
        <div className={styles.logicNode}>
          <span>02</span>
          <strong>Inside Smart Park</strong>
          <small>Foreground location + accuracy gate</small>
        </div>
        <div className={styles.logicJoin}>→</div>
        <div className={`${styles.logicNode} ${styles.logicResult}`}>
          <span>STAGE 2</span>
          <strong>Eligible park step</strong>
          <small>Smart Path proof still pending</small>
        </div>
      </div>

      <div className={styles.controls}>
        <button
          className={styles.primary}
          type="button"
          onClick={start}
          disabled={!sensorStatus?.available || state === "starting" || state === "active"}
        >
          {state === "starting" ? "Starting verification..." : "Start Smart Park test"}
        </button>
        <button
          className={styles.secondary}
          type="button"
          onClick={stop}
          disabled={state !== "active"}
        >
          Stop verification
        </button>
      </div>

      <p className={styles.message}>{message}</p>
      <div className={styles.boundaryNote}>
        <strong>ENERPOINTS LOCKED</strong>
        <span>
          Stage 2 proves real walking inside the approved park. We will award EnerPoints only after Stage 3 adds Smart Path proximity, so walking elsewhere inside the park cannot claim tile participation.
        </span>
      </div>
    </section>
  );
}
