import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  CircleGauge,
  Footprints,
  Leaf,
  Lightbulb,
  LogOut,
  RadioTower,
  ShieldCheck,
  SunMedium,
  Wind,
} from "lucide-react";

import { signOut } from "@/app/home/actions";
import CommandTwin from "@/components/command/CommandTwin";
import SectionNav from "@/components/navigation/SectionNav";
import {
  operationsLayers,
  participationPreview,
  provenanceClasses,
  telemetryPath,
} from "@/components/command/command-data";
import EnerVerseLogo from "@/components/gateway/EnerVerseLogo";
import { resolveEnerVerseRole } from "@/lib/auth/roles";
import { createClient } from "@/lib/supabase/server";

import styles from "./command.module.css";

export const dynamic = "force-dynamic";

const commandDesktopNav = [
  { id: "twin", label: "Digital Twin", href: "#twin" },
  { id: "operations", label: "Operations", href: "#operations" },
  { id: "provenance", label: "Provenance", href: "#provenance" },
  { id: "telemetry", label: "Live path", href: "#telemetry" },
];

const commandMobileNav = [
  { id: "home-route", label: "Home", href: "/home" },
  { id: "twin", label: "Twin", href: "#twin" },
  { id: "operations", label: "Layers", href: "#operations" },
  { id: "provenance", label: "Trust", href: "#provenance" },
];

export const metadata: Metadata = {
  title: "EnerVerse Command | Digital Twin",
  description:
    "Inspect the EnerVerse Smart Park through a qualitative Digital Twin that separates prototype evidence, simulation and future live telemetry.",
};

type MetadataRecord = Record<string, unknown>;

function readMetadataString(
  metadata: MetadataRecord | undefined,
  keys: string[],
): string | null {
  if (!metadata) return null;

  for (const key of keys) {
    const value = metadata[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }

  return null;
}

const operationIcons = [Footprints, CircleGauge, BatteryCharging, Lightbulb];
const telemetryIcons = [Activity, ShieldCheck, CircleGauge, RadioTower];

export default async function CommandPage() {
  const supabase = await createClient();
  const { data: claimData, error: claimError } = await supabase.auth.getClaims();

  if (claimError || !claimData?.claims?.sub) {
    redirect("/");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (resolveEnerVerseRole(user) !== "operator") {
    redirect("/walk");
  }

  const metadata = user?.user_metadata as MetadataRecord | undefined;
  const email = user?.email ?? "Authenticated EnerVerse user";
  const displayName =
    readMetadataString(metadata, ["full_name", "name", "preferred_username"]) ??
    email.split("@")[0] ??
    "Explorer";
  const firstName = displayName.split(/\s+/)[0] || "Explorer";
  const avatarUrl = readMetadataString(metadata, ["avatar_url", "picture"]);
  const userInitial = firstName.charAt(0).toUpperCase() || "E";

  return (
    <div className={styles.page}>
      <div className={styles.ambientOne} aria-hidden="true" />
      <div className={styles.ambientTwo} aria-hidden="true" />

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/home" className={styles.brandLink} aria-label="EnerVerse home">
            <EnerVerseLogo className={styles.brand} showTagline />
          </Link>

          <SectionNav
            items={commandDesktopNav}
            className={styles.desktopNav}
            activeClassName={styles.activeNav}
            ariaLabel="Command Centre navigation"
          />

          <div className={styles.userArea}>
            <div className={styles.userIdentity}>
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt=""
                  referrerPolicy="no-referrer"
                  className={styles.avatar}
                />
              ) : (
                <span className={styles.avatarFallback}>{userInitial}</span>
              )}
              <div className={styles.userText}>
                <strong>{firstName}</strong>
                <span>Command access</span>
              </div>
            </div>

            <form action={signOut}>
              <button className={styles.signOutButton} type="submit">
                <LogOut size={17} aria-hidden="true" />
                <span>Sign out</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <Link href="/home" className={styles.backLink}>
              <ArrowLeft size={16} aria-hidden="true" />
              Master Smart Park
            </Link>

            <p className={styles.eyebrow}>COMMAND / DEMO DIGITAL TWIN</p>
            <h1>
              Inspect the park.
              <span>Understand every layer.</span>
            </h1>
            <p className={styles.heroDescription}>
              The Command Centre is the supervision layer of EnerVerse. It
              brings the Smart Tile, Solar, Wind, Energy Hub, storage and park
              loads into one operational view while keeping prototype evidence,
              simulation and future live telemetry visibly separate.
            </p>

            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#twin">
                Inspect the park
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <Link className={styles.secondaryButton} href="/flow">
                Open energy flow
              </Link>
            </div>

            <div className={styles.heroCredibility}>
              <ShieldCheck size={18} aria-hidden="true" />
              <span>
                Demo Digital Twin · qualitative states only · no fabricated live telemetry
              </span>
            </div>
          </div>

          <div className={styles.heroConsole} aria-label="EnerVerse command architecture preview">
            <div className={styles.heroConsoleGrid} aria-hidden="true" />
            <div className={styles.heroConsoleTop}>
              <span className={styles.heroPulse} aria-hidden="true" />
              <strong>COMMAND SURFACE</strong>
              <small>SIMULATION</small>
            </div>

            <div className={styles.heroSources}>
              <div>
                <Footprints size={18} aria-hidden="true" />
                <span>TILE</span>
              </div>
              <div>
                <SunMedium size={18} aria-hidden="true" />
                <span>SOLAR</span>
              </div>
              <div>
                <Wind size={18} aria-hidden="true" />
                <span>WIND</span>
              </div>
            </div>

            <div className={styles.heroFlowLines} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <div className={styles.heroHub}>
              <CircleGauge size={28} aria-hidden="true" />
              <span>ENERGY HUB</span>
              <strong>ROUTING MODEL</strong>
            </div>

            <div className={styles.heroDownline} aria-hidden="true" />

            <div className={styles.heroOutputs}>
              <div>
                <BatteryCharging size={18} aria-hidden="true" />
                <span>STORAGE</span>
              </div>
              <div>
                <Leaf size={18} aria-hidden="true" />
                <span>LOADS</span>
              </div>
            </div>

            <div className={styles.heroConsoleFooter}>
              <span>6 PARK NODES</span>
              <span>1 DIGITAL TWIN</span>
            </div>
          </div>
        </section>

        <section id="twin" className={styles.section}>
          <div className={styles.sectionLead}>
            <p className={styles.eyebrow}>01 / INSPECT THE PARK</p>
            <h2>One map. Six system nodes. Zero fake telemetry.</h2>
            <p>
              Select any park node to inspect its role, evidence level, current
              data mode and route back to the underlying EnerVerse experience.
              The Command Centre supervises the story; it does not rewrite the evidence.
            </p>
          </div>
          <CommandTwin />
        </section>

        <section id="operations" className={`${styles.section} ${styles.operationsSection}`}>
          <div className={styles.sectionLead}>
            <p className={styles.eyebrow}>02 / OPERATIONS OVERVIEW</p>
            <h2>Supervise layers, not decorative numbers.</h2>
            <p>
              A useful command interface starts with system state and responsibility.
              Performance metrics only belong here after validated telemetry exists.
            </p>
          </div>

          <div className={styles.operationsGrid}>
            {operationsLayers.map((layer, index) => {
              const Icon = operationIcons[index] ?? Activity;
              return (
                <article key={layer.index} className={index === 1 ? styles.operationFeatured : styles.operationCard}>
                  <div className={styles.operationTop}>
                    <span className={styles.operationIcon}>
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <small>{layer.index}</small>
                  </div>
                  <span className={styles.operationLabel}>{layer.label}</span>
                  <h3>{layer.value}</h3>
                  <p>{layer.note}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="provenance" className={`${styles.section} ${styles.provenanceSection}`}>
          <div className={styles.provenanceIntro}>
            <span className={styles.darkBadge}>TRUST LAYER</span>
            <h2>The Command Centre must know what kind of truth it is showing.</h2>
            <p>
              EnerVerse uses explicit provenance classes so a physical test, a
              calculation, a simulation and a deployment concept never collapse
              into the same green status light.
            </p>
          </div>

          <div className={styles.provenanceGrid}>
            {provenanceClasses.map((item, index) => (
              <article key={item.label} className={index === 3 ? styles.provenanceActive : styles.provenanceCard}>
                <div>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{item.state}</span>
                </div>
                <h3>{item.label}</h3>
                <p>{item.note}</p>
              </article>
            ))}
          </div>

          <div className={styles.provenanceNote}>
            <ShieldCheck size={18} aria-hidden="true" />
            <p>
              <strong>Current Command Centre mode:</strong> SIMULATION / CONCEPT supervision.
              LIVE HARDWARE remains reserved until validated device telemetry is connected.
            </p>
          </div>
        </section>

        <section id="telemetry" className={`${styles.section} ${styles.telemetrySection}`}>
          <div className={styles.sectionLead}>
            <p className={styles.eyebrow}>03 / PATH TO LIVE OPERATIONS</p>
            <h2>Demo first. Instrumented Digital Twin later.</h2>
            <p>
              The current interface is deliberately backend-light. A future live
              mode should replace qualitative states only after a validated data
              path exists from real hardware to the Command Centre.
            </p>
          </div>

          <div className={styles.telemetryPath}>
            {telemetryPath.map((stage, index) => {
              const Icon = telemetryIcons[index] ?? Activity;
              return (
                <div key={stage.index} className={styles.telemetryStepWrap}>
                  <article className={styles.telemetryStep}>
                    <div>
                      <span>{stage.index}</span>
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <h3>{stage.label}</h3>
                    <p>{stage.note}</p>
                  </article>
                  {index < telemetryPath.length - 1 ? (
                    <ArrowRight className={styles.telemetryArrow} size={20} aria-hidden="true" />
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className={styles.liveRule}>
            <RadioTower size={19} aria-hidden="true" />
            <div>
              <strong>No live telemetry is connected in this demo.</strong>
              <span>
                That is a product-state statement, not a missing-error message. Live mode arrives only with validated hardware interfaces.
              </span>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.participationSection}`}>
          <div className={styles.participationCopy}>
            <span className={styles.nextBadge}>NEXT USER LAYER</span>
            <h2>Energy systems are complete. Public participation comes next.</h2>
            <p>
              The upcoming reward demo will turn walking activity into a visible
              participation journey without pretending user steps are equivalent
              to park electrical generation. The Command Centre is designed to
              accept that layer later, not to fake it today.
            </p>
            <div className={styles.participationState}>
              <Activity size={17} aria-hidden="true" />
              <span>Reward / step module · NOT CONNECTED YET</span>
            </div>
          </div>

          <div className={styles.participationFlow} aria-label="Future participation reward flow">
            {participationPreview.map((item, index) => (
              <div key={item} className={styles.participationNodeWrap}>
                <div className={styles.participationNode}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item}</strong>
                </div>
                {index < participationPreview.length - 1 ? (
                  <ArrowRight size={18} aria-hidden="true" />
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.systemComplete}`}>
          <div>
            <span className={styles.completeBadge}>ENERGY SYSTEM LAYER COMPLETE</span>
            <h2>Home → Tile → Solar → Wind → Flow → Command.</h2>
            <p>
              The core EnerVerse energy story is now connected end to end. From
              here, development shifts from renewable-system pages to the reward
              experience, final product corrections and Android packaging.
            </p>
          </div>
          <div className={styles.completeActions}>
            <Link href="/flow" className={styles.darkSecondaryButton}>
              Review energy flow
            </Link>
            <Link href="/home" className={styles.darkPrimaryButton}>
              Return to Smart Park
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <EnerVerseLogo className={styles.footerBrand} showTagline />
            <p>
              Digital Twin supervision · transparent provenance · prototype-led engineering.
            </p>
          </div>

          <nav className={styles.footerNav} aria-label="Command footer navigation">
            <Link href="/tile">Smart Tile</Link>
            <Link href="/solar">Solar</Link>
            <Link href="/wind">Wind</Link>
            <Link href="/flow">Energy flow</Link>
          </nav>

          <span className={styles.footerMeta}>EnerVerse demo Command Centre</span>
        </div>
      </footer>

      <SectionNav
        items={commandMobileNav}
        className={styles.mobileNav}
        activeClassName={styles.activeMobileNav}
        ariaLabel="Mobile Command destinations"
      />
    </div>
  );
}
