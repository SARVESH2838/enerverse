"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Activity,
  ArrowRight,
  BatteryCharging,
  CircleGauge,
  Footprints,
  Leaf,
  ShieldCheck,
  SunMedium,
  Wind,
} from "lucide-react";

import {
  commandNodes,
  type CommandNodeId,
} from "./command-data";
import styles from "./CommandTwin.module.css";

const nodeIcons = {
  tile: Footprints,
  solar: SunMedium,
  wind: Wind,
  hub: CircleGauge,
  storage: BatteryCharging,
  loads: Leaf,
} satisfies Record<CommandNodeId, typeof Footprints>;

export default function CommandTwin() {
  const [activeId, setActiveId] = useState<CommandNodeId>("hub");

  const active =
    commandNodes.find((node) => node.id === activeId) ?? commandNodes[0];
  const ActiveIcon = nodeIcons[active.id];

  return (
    <div className={styles.console}>
      <div className={styles.consoleBar}>
        <div className={styles.consoleIdentity}>
          <span className={styles.liveDot} aria-hidden="true" />
          <div>
            <strong>ENERVERSE DIGITAL TWIN</strong>
            <span>Qualitative park supervision model</span>
          </div>
        </div>

        <div className={styles.modeGroup}>
          <span>DEMO MODE</span>
          <strong>SIMULATION</strong>
        </div>
      </div>

      <div className={styles.systemRail} aria-label="Digital Twin systems">
        {commandNodes.map((node) => {
          const Icon = nodeIcons[node.id];
          const selected = node.id === active.id;

          return (
            <button
              key={node.id}
              type="button"
              aria-pressed={selected}
              className={`${styles.railButton} ${selected ? styles.railButtonActive : ""}`}
              onClick={() => setActiveId(node.id)}
            >
              <Icon size={16} aria-hidden="true" />
              <span>{node.shortLabel}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.workspace}>
        <div className={styles.parkPanel}>
          <div className={styles.parkStage}>
            <Image
              src="/images/enerverse-park.png"
              alt="EnerVerse Smart Park digital twin map"
              fill
              priority
              className={styles.parkImage}
              sizes="(max-width: 980px) 100vw, 66vw"
            />
            <div className={styles.mapShade} aria-hidden="true" />
            <div className={styles.mapGrid} aria-hidden="true" />
            <div className={styles.scanLine} aria-hidden="true" />

            <div className={styles.mapLabel}>
              <span>SMART PARK MAP</span>
              <strong>INSPECT THE PARK</strong>
            </div>

            <div className={styles.mapMode}>
              <ShieldCheck size={14} aria-hidden="true" />
              NO LIVE TELEMETRY
            </div>

            {commandNodes.map((node) => {
              const Icon = nodeIcons[node.id];
              const selected = node.id === active.id;

              return (
                <button
                  key={node.id}
                  type="button"
                  aria-label={`Inspect ${node.label}`}
                  aria-pressed={selected}
                  className={`${styles.hotspot} ${selected ? styles.hotspotActive : ""}`}
                  style={{ left: `${node.left}%`, top: `${node.top}%` }}
                  onClick={() => setActiveId(node.id)}
                >
                  <span className={styles.hotspotPulse} aria-hidden="true" />
                  <Icon size={15} aria-hidden="true" />
                  <span className={styles.hotspotLabel}>{node.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div className={styles.mobileSystemChips} aria-label="Digital Twin park systems">
            {commandNodes.map((node) => (
              <button
                key={node.id}
                type="button"
                className={`${styles.mobileChip} ${node.id === active.id ? styles.mobileChipActive : ""}`}
                onClick={() => setActiveId(node.id)}
              >
                {node.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <aside className={styles.inspector} aria-live="polite">
          <div className={styles.inspectorTopline}>
            <span>SYSTEM INSPECTOR</span>
            <small>{active.id.toUpperCase()} / NODE</small>
          </div>

          <div className={styles.inspectorHeading}>
            <span className={styles.activeIcon} aria-hidden="true">
              <ActiveIcon size={25} />
            </span>
            <div>
              <span className={styles.statusLabel}>QUALITATIVE STATE</span>
              <h3>{active.label}</h3>
            </div>
          </div>

          <div className={styles.stateCard}>
            <span className={styles.stateDot} aria-hidden="true" />
            <div>
              <small>SYSTEM STATUS</small>
              <strong>{active.status}</strong>
            </div>
          </div>

          <dl className={styles.inspectorData}>
            <div>
              <dt>Evidence</dt>
              <dd>{active.evidence}</dd>
            </div>
            <div>
              <dt>Current data</dt>
              <dd>{active.dataMode}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{active.role}</dd>
            </div>
          </dl>

          <p className={styles.inspectorDetail}>{active.detail}</p>

          <div className={styles.sourceLine}>
            <Activity size={15} aria-hidden="true" />
            <span>Source: {active.source}</span>
          </div>

          <Link href={active.route} className={styles.openButton}>
            {active.routeLabel}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </aside>
      </div>

      <div className={styles.consoleFooter}>
        <div>
          <ShieldCheck size={17} aria-hidden="true" />
          <span>
            The Digital Twin distinguishes physical evidence, simulation and concept states instead of blending them into one fake live dashboard.
          </span>
        </div>
        <strong>DEMO DIGITAL TWIN</strong>
      </div>
    </div>
  );
}
