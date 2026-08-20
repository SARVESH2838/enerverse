"use client";

import Image from "next/image";
import { useState } from "react";
import {
  BatteryCharging,
  Building2,
  Footprints,
  Leaf,
  SunMedium,
  Wind,
} from "lucide-react";

import { parkZones, type ParkZoneId } from "./home-data";
import styles from "./ParkExplorer.module.css";

const zoneIcons = {
  park: Leaf,
  wind: Wind,
  control: Building2,
  solar: SunMedium,
  storage: BatteryCharging,
  path: Footprints,
} satisfies Record<ParkZoneId, typeof Leaf>;

export default function ParkExplorer() {
  const [activeId, setActiveId] = useState<ParkZoneId>("control");

  const active =
    parkZones.find((zone) => zone.id === activeId) ?? parkZones[0];
  const ActiveIcon = zoneIcons[active.id];

  return (
    <section
      id="explorer"
      className={styles.section}
      aria-labelledby="explorer-title"
    >
      <div className={styles.sectionIntro}>
        <div>
          <p className={styles.eyebrow}>01 / MASTER SMART PARK</p>
          <h2 id="explorer-title">
            Explore one connected, deployable ecosystem.
          </h2>
        </div>

        <p>
          Select a zone to see how generation, storage, control and public
          value come together inside the EnerVerse park master plan.
        </p>
      </div>

      <div className={styles.explorerCard}>
        <div className={styles.imageStage}>
          <Image
            src="/images/enerverse-park.png"
            alt="Architectural model of the EnerVerse Smart Energy Park showing the control centre, solar arrays, wind systems, landscaped public park, pathways and energy-storage zone"
            fill
            priority
            className={styles.parkImage}
            sizes="(max-width: 900px) 100vw, 1240px"
          />

          <div className={styles.imageShade} aria-hidden="true" />

          <div className={styles.siteBadge}>INTERACTIVE SITE MODEL</div>

          {parkZones.map((zone) => {
            const Icon = zoneIcons[zone.id];
            const selected = zone.id === active.id;

            return (
              <button
                key={zone.id}
                type="button"
                aria-pressed={selected}
                aria-label={`Select ${zone.label}`}
                className={`${styles.hotspot} ${selected ? styles.hotspotActive : ""}`}
                style={{ left: `${zone.left}%`, top: `${zone.top}%` }}
                onClick={() => setActiveId(zone.id)}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{zone.label}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.detailRow} aria-live="polite">
          <div className={styles.detailContent}>
            <span className={styles.detailIcon} aria-hidden="true">
              <ActiveIcon size={23} />
            </span>

            <div>
              <div className={styles.detailHeading}>
                <h3>{active.label}</h3>
                <span className={styles.statusPill}>{active.status}</span>
              </div>

              <p>{active.detail}</p>
              <span className={styles.source}>Source: {active.source}</span>
            </div>
          </div>

          <a href="#systems" className={styles.exploreButton}>
            Explore system
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className={styles.mobileChips} aria-label="Park zones">
          {parkZones.map((zone) => (
            <button
              key={zone.id}
              type="button"
              className={`${styles.zoneChip} ${zone.id === active.id ? styles.zoneChipActive : ""}`}
              onClick={() => setActiveId(zone.id)}
            >
              {zone.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
