"use client";

import { useMemo, useState, type CSSProperties } from "react";
import {
  Activity,
  BatteryCharging,
  Footprints,
  Gauge,
  Leaf,
  Lightbulb,
  RadioTower,
  SunMedium,
  Wind,
} from "lucide-react";

import {
  flowScenarios,
  flowSources,
  type FlowScenarioId,
  type FlowSourceId,
} from "./flow-data";
import styles from "./EnergyFlowLab.module.css";

const sourceIcons = {
  tile: Footprints,
  solar: SunMedium,
  wind: Wind,
} satisfies Record<FlowSourceId, typeof Footprints>;

const sourceAccent = {
  tile: "#91d95f",
  solar: "#f1b84b",
  wind: "#79c8c2",
} satisfies Record<FlowSourceId, string>;

export default function EnergyFlowLab() {
  const [scenarioId, setScenarioId] = useState<FlowScenarioId>("balanced");
  const [enabled, setEnabled] = useState<Record<FlowSourceId, boolean>>({
    tile: true,
    solar: true,
    wind: true,
  });

  const scenario =
    flowScenarios.find((item) => item.id === scenarioId) ?? flowScenarios[0];

  const simulation = useMemo(() => {
    const activeSources = flowSources.filter((source) => enabled[source.id]);
    const effectiveLevels = flowSources.map((source) =>
      enabled[source.id] ? scenario.sources[source.id] : 0,
    );
    const aggregate = Math.round(
      effectiveLevels.reduce((sum, value) => sum + value, 0) / flowSources.length,
    );
    const margin = aggregate - scenario.demand;

    let storageState = "BUFFERING";
    let storageTone = "balanced";
    let loadState = "NORMAL ROUTING";

    if (activeSources.length === 0) {
      storageState = "SUPPORT REQUIRED";
      storageTone = "support";
      loadState = "ESSENTIAL LOADS ONLY";
    } else if (margin >= 12) {
      storageState = "CHARGING BIAS";
      storageTone = "charge";
      loadState = "NORMAL ROUTING";
    } else if (margin <= -18) {
      storageState = "DISCHARGE SUPPORT";
      storageTone = "support";
      loadState = "PRIORITY ROUTING";
    }

    return {
      activeCount: activeSources.length,
      aggregate,
      margin,
      storageState,
      storageTone,
      loadState,
    };
  }, [enabled, scenario]);

  const toggleSource = (sourceId: FlowSourceId) => {
    setEnabled((current) => ({ ...current, [sourceId]: !current[sourceId] }));
  };

  return (
    <div className={styles.lab}>
      <div className={styles.scenarioBar}>
        <div>
          <span className={styles.simBadge}>SIMULATION</span>
          <h3>Scenario laboratory</h3>
          <p>{scenario.description}</p>
        </div>
        <div className={styles.scenarioButtons}>
          {flowScenarios.map((item) => (
            <button
              key={item.id}
              type="button"
              className={item.id === scenarioId ? styles.activeScenario : ""}
              onClick={() => setScenarioId(item.id)}
              aria-pressed={item.id === scenarioId}
            >
              {item.shortLabel}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.networkPanel}>
        <div className={styles.networkBackdrop} aria-hidden="true" />

        <div className={styles.sourceColumn}>
          <span className={styles.columnLabel}>PARALLEL ENERGY INPUTS</span>
          {flowSources.map((source) => {
            const Icon = sourceIcons[source.id];
            const level = enabled[source.id] ? scenario.sources[source.id] : 0;
            const nodeStyle = {
              "--source-level": `${level / 100}`,
              "--source-accent": sourceAccent[source.id],
            } as CSSProperties;

            return (
              <div
                key={source.id}
                className={`${styles.sourceNode} ${
                  enabled[source.id] ? styles.sourceEnabled : styles.sourceDisabled
                }`}
                style={nodeStyle}
              >
                <div className={styles.sourceIcon}>
                  <Icon size={21} aria-hidden="true" />
                </div>
                <div className={styles.sourceCopy}>
                  <span>{source.input}</span>
                  <strong>{source.label}</strong>
                  <small>{source.provenance}</small>
                </div>
                <div className={styles.sourceMeter} aria-label={`${source.label} modeled availability ${level}%`}>
                  <span style={{ width: `${level}%` }} />
                </div>
                <button
                  type="button"
                  className={styles.sourceToggle}
                  onClick={() => toggleSource(source.id)}
                  aria-pressed={enabled[source.id]}
                  aria-label={`${enabled[source.id] ? "Disable" : "Enable"} ${source.label} in simulation`}
                >
                  {enabled[source.id] ? "ON" : "OFF"}
                </button>
                <div className={styles.sourcePulse} aria-hidden="true" />
              </div>
            );
          })}
        </div>

        <div className={styles.networkCore}>
          <div className={styles.inputBus} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <article className={styles.hubNode}>
            <div className={styles.orbit} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <Gauge size={28} aria-hidden="true" />
            <span>ENERGY HUB</span>
            <strong>{simulation.activeCount} SOURCE{simulation.activeCount === 1 ? "" : "S"} ACTIVE</strong>
            <small>Aggregation + routing concept</small>
          </article>

          <div className={styles.verticalBus} aria-hidden="true">
            <span />
            <span />
          </div>

          <article
            className={`${styles.storageNode} ${styles[simulation.storageTone]}`}
          >
            <BatteryCharging size={24} aria-hidden="true" />
            <span>STORAGE / DISTRIBUTION</span>
            <strong>{simulation.storageState}</strong>
            <small>Qualitative demo response</small>
          </article>
        </div>

        <div className={styles.loadColumn}>
          <span className={styles.columnLabel}>PARK LOADS</span>
          <article className={styles.loadNode}>
            <Lightbulb size={20} aria-hidden="true" />
            <div><strong>Safety lighting</strong><span>Priority 1</span></div>
          </article>
          <article className={styles.loadNode}>
            <RadioTower size={20} aria-hidden="true" />
            <div><strong>Sensors + control</strong><span>Priority 2</span></div>
          </article>
          <article className={styles.loadNode}>
            <Leaf size={20} aria-hidden="true" />
            <div><strong>Public systems</strong><span>Priority 3</span></div>
          </article>

          <div className={styles.routingState}>
            <Activity size={18} aria-hidden="true" />
            <span>ROUTING STATE</span>
            <strong>{simulation.loadState}</strong>
          </div>
        </div>
      </div>

      <div className={styles.readoutGrid}>
        <article>
          <span>Source availability index</span>
          <strong>{simulation.aggregate}%</strong>
          <small>NORMALIZED MODEL</small>
        </article>
        <article>
          <span>Modeled park demand</span>
          <strong>{scenario.demand}%</strong>
          <small>SCENARIO PARAMETER</small>
        </article>
        <article>
          <span>Balance indicator</span>
          <strong>{simulation.margin > 0 ? "+" : ""}{simulation.margin}</strong>
          <small>RELATIVE INDEX ONLY</small>
        </article>
        <article>
          <span>Storage response</span>
          <strong>{simulation.storageState}</strong>
          <small>QUALITATIVE STATE</small>
        </article>
      </div>

      <p className={styles.disclaimer}>
        The laboratory uses normalized source and demand indices only. It does
        not represent measured watts, battery state of charge, annual energy,
        efficiency, capacity factor or live park telemetry.
      </p>
    </div>
  );
}
