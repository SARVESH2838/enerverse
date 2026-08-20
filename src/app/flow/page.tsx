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
import EnergyFlowLab from "@/components/flow/EnergyFlowLab";
import SectionNav from "@/components/navigation/SectionNav";
import {
  credibilityRules,
  flowSources,
  hubStages,
  parkLoads,
} from "@/components/flow/flow-data";
import EnerVerseLogo from "@/components/gateway/EnerVerseLogo";
import { resolveEnerVerseRole } from "@/lib/auth/roles";
import { createClient } from "@/lib/supabase/server";

import styles from "./flow.module.css";

export const dynamic = "force-dynamic";

const flowDesktopNav = [
  { id: "network", label: "Network", href: "#network" },
  { id: "hub", label: "Energy Hub", href: "#hub" },
  { id: "loads", label: "Park loads", href: "#loads" },
  { id: "credibility", label: "Credibility", href: "#credibility" },
];

const flowMobileNav = [
  { id: "home-route", label: "Home", href: "/home" },
  { id: "network", label: "Network", href: "#network" },
  { id: "hub", label: "Hub", href: "#hub" },
  { id: "loads", label: "Loads", href: "#loads" },
];

export const metadata: Metadata = {
  title: "EnerVerse Flow | Unified Energy Network",
  description:
    "Explore how Smart Tile, Solar and Wind connect through the EnerVerse Energy Hub, storage layer and priority park loads.",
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

const sourceIcons = {
  tile: Footprints,
  solar: SunMedium,
  wind: Wind,
} as const;

export default async function FlowPage() {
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
            items={flowDesktopNav}
            className={styles.desktopNav}
            activeClassName={styles.activeNav}
            ariaLabel="Energy Flow page navigation"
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
                <span>Energy flow</span>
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

            <p className={styles.eyebrow}>FLOW / UNIFIED ENERGY NETWORK</p>
            <h1>
              Three sources.
              <span>One understandable energy ecosystem.</span>
            </h1>
            <p className={styles.heroDescription}>
              EnerVerse does not treat Smart Tile, Solar and Wind as isolated
              attractions. This experience shows how independent energy inputs
              can converge through one Energy Hub, a storage and distribution
              layer, and priority public-space loads.
            </p>

            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#network">
                Control the ecosystem
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a className={styles.secondaryButton} href="#hub">
                Understand the hub
              </a>
            </div>

            <div className={styles.heroFacts}>
              <article>
                <strong>3</strong>
                <span>parallel energy inputs</span>
              </article>
              <article>
                <strong>1</strong>
                <span>unified Energy Hub</span>
              </article>
              <article>
                <strong>0</strong>
                <span>fabricated live metrics</span>
              </article>
            </div>
          </div>

          <div className={styles.heroNetwork} aria-label="Conceptual EnerVerse energy network">
            <div className={styles.heroGrid} aria-hidden="true" />
            <div className={`${styles.heroSource} ${styles.heroTile}`}>
              <Footprints size={21} aria-hidden="true" />
              <span>SMART TILE</span>
              <small>PROTOTYPE</small>
            </div>
            <div className={`${styles.heroSource} ${styles.heroSolar}`}>
              <SunMedium size={21} aria-hidden="true" />
              <span>SOLAR</span>
              <small>PROTOTYPE</small>
            </div>
            <div className={`${styles.heroSource} ${styles.heroWind}`}>
              <Wind size={21} aria-hidden="true" />
              <span>WIND</span>
              <small>R&amp;D</small>
            </div>

            <div className={styles.heroLines} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <div className={styles.heroHub}>
              <CircleGauge size={29} aria-hidden="true" />
              <span>ENERGY HUB</span>
              <strong>UNIFIED ROUTING</strong>
            </div>

            <div className={styles.heroOutputLine} aria-hidden="true" />
            <div className={styles.heroStorage}>
              <BatteryCharging size={19} aria-hidden="true" />
              <span>STORAGE</span>
            </div>
            <div className={styles.heroLoad}>
              <Leaf size={18} aria-hidden="true" />
              <span>PARK LOADS</span>
            </div>

            <span className={styles.heroSimulationBadge}>SYSTEM CONCEPT · SIMULATION</span>
          </div>
        </section>

        <section id="network" className={styles.section}>
          <div className={styles.sectionLead}>
            <p className={styles.eyebrow}>01 / CONTROL THE ECOSYSTEM</p>
            <h2>Change the scenario. Watch the network adapt.</h2>
            <p>
              Select a park condition or disable individual sources. The model
              updates source availability, Energy Hub state, storage behaviour
              and load routing using normalized indices only.
            </p>
          </div>
          <EnergyFlowLab />
        </section>

        <section className={`${styles.section} ${styles.complementSection}`}>
          <div className={styles.sectionLead}>
            <p className={styles.eyebrow}>02 / WHY THREE SOURCES</p>
            <h2>Different resources become useful at different moments.</h2>
            <p>
              Hybridization only matters if each source earns its place. The
              system therefore treats every technology as a separate input with
              its own availability, evidence level and operating limits.
            </p>
          </div>

          <div className={styles.sourceGrid}>
            {flowSources.map((source) => {
              const Icon = sourceIcons[source.id];
              return (
                <Link key={source.id} href={source.route} className={styles.sourceCard}>
                  <div className={styles.sourceCardTop}>
                    <span className={styles.sourceIcon}><Icon size={22} aria-hidden="true" /></span>
                    <small>{source.provenance}</small>
                  </div>
                  <span className={styles.sourceInput}>{source.input}</span>
                  <h3>{source.label}</h3>
                  <p>{source.note}</p>
                  <div className={styles.cardLink}>
                    Open source experience
                    <ArrowRight size={16} aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section id="hub" className={`${styles.section} ${styles.hubSection}`}>
          <div className={styles.hubIntro}>
            <p className={styles.eyebrow}>03 / ENERGY HUB</p>
            <h2>The system boundary where three sources become one network.</h2>
            <p>
              The Energy Hub is a system architecture, not a magic box. Each
              source still requires appropriate conditioning, protection and
              control before it can share a common electrical layer.
            </p>
            <div className={styles.hubCredibility}>
              <ShieldCheck size={18} aria-hidden="true" />
              No fixed bus voltage is claimed until the final electrical design is validated.
            </div>
          </div>

          <div className={styles.stageStack}>
            {hubStages.map((stage) => (
              <article key={stage.index} className={styles.stageCard}>
                <span>{stage.index}</span>
                <div>
                  <h3>{stage.label}</h3>
                  <p>{stage.note}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.storageSection}`}>
          <div className={styles.sectionLead}>
            <p className={styles.eyebrow}>04 / TEMPORAL BUFFERING</p>
            <h2>Generation and demand do not arrive on the same schedule.</h2>
            <p>
              Storage is represented as the time-shifting layer between
              variable energy inputs and useful park services. The demo shows
              control states, not battery capacity or state-of-charge claims.
            </p>
          </div>

          <div className={styles.storageStory}>
            <article>
              <SunMedium size={22} aria-hidden="true" />
              <span>RESOURCE AVAILABLE</span>
              <strong>Generation can exceed immediate demand</strong>
              <p>Excess modeled availability can bias the system toward storage.</p>
            </article>
            <ArrowRight className={styles.storyArrow} size={22} aria-hidden="true" />
            <article className={styles.storageStoryPrimary}>
              <BatteryCharging size={23} aria-hidden="true" />
              <span>STORAGE LAYER</span>
              <strong>Buffer the timing mismatch</strong>
              <p>Charging, buffering and support are qualitative control states.</p>
            </article>
            <ArrowRight className={styles.storyArrow} size={22} aria-hidden="true" />
            <article>
              <Lightbulb size={22} aria-hidden="true" />
              <span>DEMAND CONTINUES</span>
              <strong>Park services still need continuity</strong>
              <p>Priority routing keeps essential services conceptually first.</p>
            </article>
          </div>
        </section>

        <section id="loads" className={`${styles.section} ${styles.loadsSection}`}>
          <div className={styles.sectionLead}>
            <p className={styles.eyebrow}>05 / LOAD PRIORITY</p>
            <h2>Useful community power is the destination.</h2>
            <p>
              EnerVerse is designed around modest public-space loads rather
              than exaggerated appliance claims. Priority logic protects the
              services that matter most to safety and operation.
            </p>
          </div>

          <div className={styles.loadGrid}>
            {parkLoads.map((load, index) => {
              const icons = [Lightbulb, RadioTower, Activity];
              const Icon = icons[index] ?? Activity;
              return (
                <article key={load.label} className={index === 0 ? styles.loadFeatured : styles.loadCard}>
                  <div className={styles.loadCardTop}>
                    <span><Icon size={22} aria-hidden="true" /></span>
                    <small>{load.priority}</small>
                  </div>
                  <h3>{load.label}</h3>
                  <p>{load.note}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="credibility" className={`${styles.section} ${styles.credibilitySection}`}>
          <div className={styles.credibilityIntro}>
            <span className={styles.credibilityBadge}>DATA PROVENANCE FIRST</span>
            <h2>One network. Multiple evidence levels.</h2>
            <p>
              A system diagram becomes misleading the moment simulated states
              are dressed up as field data. EnerVerse keeps the integration
              story useful by labeling what is physical, modeled and conceptual.
            </p>
          </div>

          <div className={styles.ruleGrid}>
            {credibilityRules.map((rule) => (
              <article key={rule}>
                <CheckCircle2 size={19} aria-hidden="true" />
                <p>{rule}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.commandBridge}`}>
          <div>
            <span className={styles.commandBadge}>NEXT SYSTEM LAYER</span>
            <h2>Flow explains the network. Command Centre will supervise it.</h2>
            <p>
              The next EnerVerse component turns this architecture into a calm
              Digital Twin view for source status, routing, storage concepts,
              park loads and future reward-system integration.
            </p>
          </div>
          <Link href="/command" className={styles.commandButton}>
            Preview demo twin
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <EnerVerseLogo className={styles.footerBrand} showTagline />
            <p>
              Three renewable inputs · one Energy Hub · transparent system states.
            </p>
          </div>
          <nav className={styles.footerNav} aria-label="Flow footer navigation">
            <Link href="/tile">Smart Tile</Link>
            <Link href="/solar">Solar</Link>
            <Link href="/wind">Wind</Link>
            <Link href="/command">Command Centre</Link>
          </nav>
          <span className={styles.footerMeta}>EnerVerse system simulation</span>
        </div>
      </footer>

      <SectionNav
        items={flowMobileNav}
        className={styles.mobileNav}
        activeClassName={styles.activeMobileNav}
        ariaLabel="Mobile Flow destinations"
      />
    </div>
  );
}
