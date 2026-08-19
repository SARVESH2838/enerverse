"use client";

import { useMemo, useState, type CSSProperties } from "react";
import {
  Activity,
  CircleGauge,
  SunMedium,
} from "lucide-react";

import { skyModes, type SolarSkyMode } from "./solar-data";
import styles from "./SolarSimulator.module.css";

function formatTime(hour: number) {
  const wholeHour = Math.floor(hour);
  const minutes = Math.round((hour - wholeHour) * 60);
  const normalizedHour = wholeHour % 24;
  const suffix = normalizedHour >= 12 ? "PM" : "AM";
  const twelveHour = normalizedHour % 12 || 12;
  return `${twelveHour}:${minutes.toString().padStart(2, "0")} ${suffix}`;
}

function getPhase(hour: number) {
  if (hour < 8) return "Early morning";
  if (hour < 11) return "Rising input";
  if (hour < 14) return "Solar peak window";
  if (hour < 17) return "Falling input";
  return "Evening edge";
}

export default function SolarSimulator() {
  const [hour, setHour] = useState(12);
  const [skyMode, setSkyMode] = useState<SolarSkyMode>("clear");

  const sky = skyModes.find((mode) => mode.id === skyMode) ?? skyModes[0];

  const simulation = useMemo(() => {
    const dayProgress = Math.min(1, Math.max(0, (hour - 6) / 12));
    const geometryFactor = Math.max(0, Math.sin(dayProgress * Math.PI));
    const combinedFactor = geometryFactor * sky.factor;
    const modeledIrradiance = Math.round(1000 * combinedFactor);
    const relativeCapture = Math.round(100 * combinedFactor);
    const sunX = 4 + dayProgress * 92;
    const sunY = 72 - Math.sin(dayProgress * Math.PI) * 58;

    let state = "LOW";
    if (relativeCapture >= 75) state = "HIGH";
    else if (relativeCapture >= 40) state = "MODERATE";

    return {
      modeledIrradiance,
      relativeCapture,
      sunX,
      sunY,
      state,
    };
  }, [hour, sky.factor]);

  const stageStyle = {
    "--sun-x": `${simulation.sunX}%`,
    "--sun-y": `${simulation.sunY}%`,
    "--solar-strength": `${simulation.relativeCapture / 100}`,
  } as CSSProperties;

  return (
    <div className={styles.simulator}>
      <div className={styles.visualPanel} style={stageStyle}>
        <div className={styles.skyGlow} aria-hidden="true" />
        <div className={styles.sun} aria-hidden="true">
          <SunMedium size={30} />
        </div>

        <div className={styles.sunArc} aria-hidden="true" />
        <div className={styles.rayField} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className={styles.canopyScene}>
          <div className={styles.panelSurface}>
            {Array.from({ length: 18 }).map((_, index) => (
              <span key={index} />
            ))}
          </div>
          <div className={styles.canopyBeam} />
          <div className={styles.canopyLegLeft} />
          <div className={styles.canopyLegRight} />
        </div>

        <div className={styles.energyStream} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className={styles.hubNode}>
          <Activity size={18} aria-hidden="true" />
          <span>ENERGY HUB</span>
        </div>

        <div className={styles.stageLabels}>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
        </div>
      </div>

      <div className={styles.controlsPanel}>
        <div className={styles.simHeader}>
          <div>
            <span className={styles.simBadge}>SIMULATION</span>
            <h3>Sun-path laboratory</h3>
          </div>
          <span className={styles.livePhase}>{getPhase(hour)}</span>
        </div>

        <div className={styles.controlBlock}>
          <div className={styles.controlLabel}>
            <span>Sun position</span>
            <strong>{formatTime(hour)}</strong>
          </div>
          <input
            className={styles.range}
            type="range"
            min="6"
            max="18"
            step="0.25"
            value={hour}
            onChange={(event) => setHour(Number(event.target.value))}
            aria-label="Simulated time of day"
          />
        </div>

        <div className={styles.controlBlock}>
          <div className={styles.controlLabel}>
            <span>Sky condition</span>
            <strong>{sky.label}</strong>
          </div>
          <div className={styles.skyButtons}>
            {skyModes.map((mode) => (
              <button
                key={mode.id}
                type="button"
                className={mode.id === skyMode ? styles.activeSky : ""}
                onClick={() => setSkyMode(mode.id)}
                aria-pressed={mode.id === skyMode}
              >
                <SunMedium size={16} aria-hidden="true" />
                {mode.label}
              </button>
            ))}
          </div>
          <p className={styles.factorNote}>{sky.note}</p>
        </div>

        <div className={styles.metrics}>
          <article>
            <CircleGauge size={18} aria-hidden="true" />
            <span>Modeled irradiance</span>
            <strong>{simulation.modeledIrradiance} W/m²</strong>
            <small>SIMULATION PARAMETER</small>
          </article>
          <article>
            <SunMedium size={18} aria-hidden="true" />
            <span>Relative capture</span>
            <strong>{simulation.relativeCapture}%</strong>
            <small>MODEL INDEX</small>
          </article>
          <article>
            <Activity size={18} aria-hidden="true" />
            <span>Energy-hub input</span>
            <strong>{simulation.state}</strong>
            <small>QUALITATIVE STATE</small>
          </article>
        </div>

        <p className={styles.disclaimer}>
          Simplified educational model using a 1000 W/m² reference ceiling and
          a smooth daylight curve. It is not a Chennai weather forecast, panel
          datasheet prediction or live hardware telemetry.
        </p>
      </div>
    </div>
  );
}
