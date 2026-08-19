"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { Activity, CircleGauge, Wind } from "lucide-react";

import {
  flapModes,
  flowPatterns,
  type FlapModeId,
  type WindDirection,
  type WindFlowPattern,
} from "./wind-data";
import styles from "./WindLab.module.css";

const particleRows = [8, 16, 24, 33, 42, 51, 60, 69, 77, 86, 13, 28, 47, 64, 82, 20, 56, 73];

export default function WindLab() {
  const [windSpeed, setWindSpeed] = useState(6);
  const [direction, setDirection] = useState<WindDirection>("ltr");
  const [flowPattern, setFlowPattern] = useState<WindFlowPattern>("turbulent");
  const [flapMode, setFlapMode] = useState<FlapModeId>("capture");

  const selectedMode = flapModes.find((mode) => mode.id === flapMode) ?? flapModes[0];
  const selectedFlow = flowPatterns.find((flow) => flow.id === flowPattern) ?? flowPatterns[0];

  const simulation = useMemo(() => {
    const normalizedSpeed = Math.min(1, Math.max(0, windSpeed / 12));
    const kineticIndex = Math.round(Math.pow(normalizedSpeed, 3) * 100);
    const rotorResponse = Math.round(normalizedSpeed * 100);
    const spinDuration = windSpeed < 0.4 ? 18 : Math.max(1.8, 13 - windSpeed * 0.88);
    const particleDuration = windSpeed < 0.4 ? 9 : Math.max(0.9, 6.2 - windSpeed * 0.42);

    return {
      kineticIndex,
      rotorResponse,
      spinDuration,
      particleDuration,
    };
  }, [windSpeed]);

  const stageStyle = {
    "--wind-strength": `${Math.max(0.05, windSpeed / 12)}`,
    "--spin-duration": `${simulation.spinDuration}s`,
    "--particle-duration": `${simulation.particleDuration}s`,
    "--flap-angle": `${selectedMode.angle}deg`,
  } as CSSProperties;

  return (
    <div className={styles.lab}>
      <div
        className={`${styles.visualPanel} ${
          direction === "rtl" ? styles.reverseFlow : ""
        } ${flowPattern === "turbulent" ? styles.turbulent : ""}`}
        style={stageStyle}
      >
        <div className={styles.flowGlow} aria-hidden="true" />
        <div className={styles.particles} aria-hidden="true">
          {particleRows.map((top, index) => (
            <span
              key={`${top}-${index}`}
              style={
                {
                  "--particle-top": `${top}%`,
                  "--particle-delay": `${-(index * 0.31)}s`,
                  "--particle-scale": `${0.55 + (index % 5) * 0.11}`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <div className={styles.wallCap} aria-hidden="true">
          <span className={styles.wallLeft} />
          <span className={styles.wallRight} />
        </div>

        <div className={styles.turbineAssembly} aria-label="Animated conceptual vertical-axis turbine">
          <div className={styles.topRing} />
          <div className={styles.rotor}>
            {[0, 1, 2].map((blade) => (
              <div
                key={blade}
                className={styles.bladeArm}
                style={{ "--blade-index": blade } as CSSProperties}
              >
                <span className={styles.mainBlade} />
                <span className={styles.flap} />
              </div>
            ))}
          </div>
          <div className={styles.shaft} />
          <div className={styles.generator}>
            <span />
            <strong>PMG</strong>
          </div>
        </div>

        <div className={styles.energyLine} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className={styles.hubNode}>
          <Activity size={18} aria-hidden="true" />
          <span>ENERGY HUB</span>
        </div>

        <div className={styles.flowReadout}>
          <span>SIMULATED AIRFLOW</span>
          <strong>{windSpeed.toFixed(1)} m/s</strong>
          <small>{direction === "ltr" ? "WEST → EAST" : "EAST → WEST"}</small>
        </div>

        <div className={styles.modeReadout}>
          <span>FLAP VISUALIZATION</span>
          <strong>{selectedMode.shortLabel}</strong>
          <small>R&D mechanism state</small>
        </div>
      </div>

      <div className={styles.controlsPanel}>
        <div className={styles.labHeader}>
          <div>
            <span className={styles.simBadge}>SIMULATION</span>
            <h3>Urban airflow laboratory</h3>
          </div>
          <Wind size={24} aria-hidden="true" />
        </div>

        <div className={styles.controlBlock}>
          <div className={styles.controlLabel}>
            <span>Wind-speed parameter</span>
            <strong>{windSpeed.toFixed(1)} m/s</strong>
          </div>
          <input
            className={styles.range}
            type="range"
            min="0"
            max="12"
            step="0.1"
            value={windSpeed}
            onChange={(event) => setWindSpeed(Number(event.target.value))}
            aria-label="Simulated wind-speed parameter"
          />
          <div className={styles.rangeLabels} aria-hidden="true">
            <span>CALM</span>
            <span>MODERATE</span>
            <span>STRONG</span>
          </div>
        </div>

        <div className={styles.controlBlock}>
          <div className={styles.controlLabel}>
            <span>Flow direction</span>
            <strong>{direction === "ltr" ? "W → E" : "E → W"}</strong>
          </div>
          <div className={styles.segmentedControl}>
            <button
              type="button"
              className={direction === "ltr" ? styles.activeButton : ""}
              onClick={() => setDirection("ltr")}
              aria-pressed={direction === "ltr"}
            >
              West → East
            </button>
            <button
              type="button"
              className={direction === "rtl" ? styles.activeButton : ""}
              onClick={() => setDirection("rtl")}
              aria-pressed={direction === "rtl"}
            >
              East → West
            </button>
          </div>
        </div>

        <div className={styles.controlBlock}>
          <div className={styles.controlLabel}>
            <span>Urban flow pattern</span>
            <strong>{selectedFlow.label}</strong>
          </div>
          <div className={styles.segmentedControl}>
            {flowPatterns.map((flow) => (
              <button
                key={flow.id}
                type="button"
                className={flow.id === flowPattern ? styles.activeButton : ""}
                onClick={() => setFlowPattern(flow.id)}
                aria-pressed={flow.id === flowPattern}
              >
                {flow.label}
              </button>
            ))}
          </div>
          <p className={styles.controlNote}>{selectedFlow.note}</p>
        </div>

        <div className={styles.controlBlock}>
          <div className={styles.controlLabel}>
            <span>Adaptive-panel state</span>
            <strong>{selectedMode.shortLabel}</strong>
          </div>
          <div className={styles.modeButtons}>
            {flapModes.map((mode) => (
              <button
                key={mode.id}
                type="button"
                className={mode.id === flapMode ? styles.activeMode : ""}
                onClick={() => setFlapMode(mode.id)}
                aria-pressed={mode.id === flapMode}
              >
                <span>{mode.index}</span>
                {mode.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.metrics}>
          <article>
            <CircleGauge size={18} aria-hidden="true" />
            <span>Relative wind input</span>
            <strong>{simulation.kineticIndex}%</strong>
            <small>V³ NORMALIZED INDEX</small>
          </article>
          <article>
            <Activity size={18} aria-hidden="true" />
            <span>Rotor visual response</span>
            <strong>{simulation.rotorResponse}%</strong>
            <small>MODEL INDEX</small>
          </article>
          <article>
            <Wind size={18} aria-hidden="true" />
            <span>Mechanism state</span>
            <strong>{selectedMode.shortLabel}</strong>
            <small>R&D CONCEPT</small>
          </article>
        </div>

        <p className={styles.disclaimer}>
          This laboratory visualizes airflow and the proposed flap states. The V³
          index only normalizes the wind-speed cubed relationship against the
          12 m/s demo ceiling. It is not a turbine power curve, CFD result,
          cut-in measurement or live hardware telemetry.
        </p>
      </div>
    </div>
  );
}
