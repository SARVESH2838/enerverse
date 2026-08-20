import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Activity,
  ArrowRight,
  BatteryCharging,
  Building2,
  CheckCircle2,
  CircleGauge,
  Footprints,
  Leaf,
  LogOut,
  ShieldCheck,
  SunMedium,
  Wind,
} from "lucide-react";

import EnerVerseLogo from "@/components/gateway/EnerVerseLogo";
import ParkExplorer from "@/components/home/ParkExplorer";
import SectionNav from "@/components/navigation/SectionNav";
import {
  commandStates,
  energySystems,
  evidenceItems,
  type EnergySystemId,
  type EvidenceItemId,
} from "@/components/home/home-data";
import { resolveEnerVerseRole } from "@/lib/auth/roles";
import { createClient } from "@/lib/supabase/server";

import { signOut } from "./actions";
import styles from "./home.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "EnerVerse Home | Intelligent Energy Ecosystem",
  description:
    "Explore the EnerVerse Master Smart Park, its three energy inputs, unified flow and digital-twin concept.",
};

type MetadataRecord = Record<string, unknown>;

function readMetadataString(
  metadata: MetadataRecord | undefined,
  keys: string[],
): string | null {
  if (!metadata) {
    return null;
  }

  for (const key of keys) {
    const value = metadata[key];

    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  return null;
}

const systemIcons = {
  tile: Footprints,
  solar: SunMedium,
  wind: Wind,
} satisfies Record<EnergySystemId, typeof Footprints>;

const evidenceIcons = {
  tile: Footprints,
  solar: SunMedium,
  wind: Wind,
  "park-model": Building2,
} satisfies Record<EvidenceItemId, typeof Footprints>;

const homeDesktopNav = [
  { id: "top", label: "Home", href: "#top" },
  { id: "explorer", label: "Park", href: "#explorer" },
  { id: "systems", label: "Systems", href: "#systems" },
  { id: "flow", label: "Energy flow", href: "#flow" },
  { id: "command-route", label: "Command Centre", href: "/command" },
];

const homeMobileNav = [
  { id: "top", label: "Home", href: "#top" },
  { id: "explorer", label: "Park", href: "#explorer" },
  { id: "systems", label: "Systems", href: "#systems" },
  { id: "command-route", label: "Twin", href: "/command" },
];

export default async function HomePage() {
  const supabase = await createClient();

  const { data: claimData, error: claimError } =
    await supabase.auth.getClaims();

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
            items={homeDesktopNav}
            className={styles.desktopNav}
            activeClassName={styles.activeNav}
            ariaLabel="Primary navigation"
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
                <span>Explorer access</span>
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
        <section id="top" className={styles.hero}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>INTELLIGENT CLEAN-ENERGY ECOSYSTEM</p>

              <h1>
                One park.
                <span>Three energy streams.</span>
                One connected future.
              </h1>

              <p className={styles.heroDescription}>
                EnerVerse brings human movement, sunlight and urban wind into
                one visible public ecosystem, designed around a real Smart
                Energy Park concept and supported by physical prototype work.
              </p>

              <div className={styles.heroActions}>
                <a className={styles.primaryButton} href="#explorer">
                  Explore the park
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a className={styles.secondaryButton} href="#flow">
                  See energy flow
                </a>
                <Link className={styles.secondaryButton} href="/command">
                  Open demo twin
                </Link>
              </div>

              <div className={styles.authLine}>
                <ShieldCheck size={17} aria-hidden="true" />
                <span>
                  Secure EnerVerse session · <strong>{email}</strong>
                </span>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.heroImageFrame}>
                <Image
                  src="/images/enerverse-park.png"
                  alt="EnerVerse Master Smart Park"
                  fill
                  priority
                  className={styles.heroImage}
                  sizes="(max-width: 980px) 100vw, 54vw"
                />
                <div className={styles.heroImageShade} aria-hidden="true" />
                <div className={styles.heroImageCaption}>
                  <span>MASTER SMART PARK</span>
                  <strong>
                    A physical ecosystem, not four disconnected inventions.
                  </strong>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.heroStats} aria-label="EnerVerse overview">
            <article>
              <strong>3</strong>
              <span>Renewable inputs</span>
            </article>
            <article>
              <strong>1</strong>
              <span>Unified energy hub</span>
            </article>
            <article>
              <strong>6</strong>
              <span>Connected park zones</span>
            </article>
          </div>
        </section>

        <ParkExplorer />

        <section id="systems" className={styles.section}>
          <p className={styles.eyebrow}>02 / ENERGY INPUTS</p>
          <div className={styles.sectionHeading}>
            <h2>Three environmental inputs. One shared purpose.</h2>
            <p>
              Each source is presented according to its real prototype or
              concept status, without presenting estimated output as measured
              field performance.
            </p>
          </div>

          <div className={styles.systemGrid}>
            {energySystems.map((system) => {
              const Icon = systemIcons[system.id];
              const cardClass = styles.systemCard;

              const content = (
                <>
                  <div className={styles.systemCardTop}>
                    <span className={styles.systemIcon}>
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <span className={styles.statusPill}>{system.status}</span>
                  </div>

                  <p className={styles.systemInput}>{system.input}</p>
                  <h3>{system.label}</h3>
                  <p className={styles.systemDescription}>{system.description}</p>

                  <div className={styles.systemPath}>
                    <span>{system.path}</span>
                    {system.href ? <ArrowRight size={17} aria-hidden="true" /> : null}
                  </div>
                </>
              );

              return system.href ? (
                <Link
                  key={system.id}
                  href={system.href}
                  className={cardClass}
                  aria-label={`Open the EnerVerse ${system.label} experience`}
                >
                  {content}
                </Link>
              ) : (
                <article key={system.id} className={cardClass}>
                  {content}
                </article>
              );
            })}
          </div>
        </section>

        <section id="flow" className={styles.flowSection}>
          <div className={styles.section}>
            <p className={styles.eyebrow}>03 / UNIFIED ENERGY FLOW</p>
            <h2 className={styles.flowTitle}>
              From environmental input to useful community power.
            </h2>

            <div className={styles.flowCard}>
              <div className={styles.flowDiagram}>
                <div className={styles.sourceStack}>
                  <div className={styles.flowNode}>
                    <Footprints size={20} aria-hidden="true" />
                    <span>Smart Tile</span>
                    <i aria-label="Independent source" />
                  </div>
                  <div className={styles.flowNode}>
                    <SunMedium size={20} aria-hidden="true" />
                    <span>Solar</span>
                    <i aria-label="Independent source" />
                  </div>
                  <div className={styles.flowNode}>
                    <Wind size={20} aria-hidden="true" />
                    <span>Wind</span>
                    <i aria-label="Independent source" />
                  </div>
                </div>

                <div className={styles.flowBridge} aria-hidden="true">
                  <span />
                  <ArrowRight size={24} />
                </div>

                <div className={styles.outputFlow}>
                  <div className={`${styles.flowNode} ${styles.primaryFlowNode}`}>
                    <CircleGauge size={20} aria-hidden="true" />
                    <span>Energy Hub</span>
                  </div>
                  <ArrowRight className={styles.flowArrow} size={20} aria-hidden="true" />
                  <div className={styles.flowNode}>
                    <BatteryCharging size={20} aria-hidden="true" />
                    <span>Storage / Distribution</span>
                  </div>
                  <ArrowRight className={styles.flowArrow} size={20} aria-hidden="true" />
                  <div className={styles.flowNode}>
                    <Leaf size={20} aria-hidden="true" />
                    <span>Park Loads</span>
                  </div>
                </div>
              </div>

              <div className={styles.flowFooter}>
                <p>
                  <strong>CONCEPT</strong> · System-flow visualization for
                  communication and prototype planning. It is not live energy
                  telemetry.
                </p>
                <Link className={styles.primaryButton} href="/flow">
                  Open interactive flow
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.evidenceSection}`}>
          <div className={styles.evidenceIntro}>
            <p className={styles.eyebrow}>04 / PROTOTYPE-LED ENGINEERING</p>
            <h2>Evidence before spectacle.</h2>
            <p>
              EnerVerse separates physical prototype work from future park
              deployment concepts. Simulation and concept states are never
              presented as live measurements.
            </p>
          </div>

          <div className={styles.evidenceGrid}>
            {evidenceItems.map((item) => {
              const Icon = evidenceIcons[item.id];

              return (
                <article key={item.id} className={styles.evidenceCard}>
                  <span className={styles.evidenceIcon}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3>{item.name}</h3>
                  <p>{item.note}</p>
                  <span className={styles.evidenceStatus}>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    {item.status}
                  </span>
                </article>
              );
            })}
          </div>
        </section>

        <section id="command" className={`${styles.section} ${styles.commandSection}`}>
          <div className={styles.commandPanel}>
            <div className={styles.commandIntro}>
              <span className={styles.demoPill}>DEMO DIGITAL TWIN · SIMULATION</span>
              <h2>The park, made understandable.</h2>
              <p>
                A qualitative Command Centre preview brings energy inputs,
                routing, storage concepts and park loads into one calm
                operational view.
              </p>
              <div className={styles.commandCredibility}>
                <ShieldCheck size={18} aria-hidden="true" />
                No fabricated technical performance values
              </div>
              <Link className={styles.primaryButton} href="/command">
                Open Command Centre
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>

            <div className={styles.commandGrid}>
              {commandStates.map((state) => (
                <article key={state.label} className={styles.commandCard}>
                  <div>
                    <span>{state.label}</span>
                    <Activity size={17} aria-hidden="true" />
                  </div>
                  <strong>{state.value}</strong>
                  <p>{state.note}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <EnerVerseLogo className={styles.footerBrand} showTagline />
            <p>
              Integrated smart-energy park ecosystem · prototype-led
              engineering · transparent data provenance.
            </p>
          </div>

          <nav aria-label="Footer navigation" className={styles.footerNav}>
            <a href="#explorer">Park explorer</a>
            <a href="#systems">Systems</a>
            <a href="#flow">Energy flow</a>
            <Link href="/command">Demo twin</Link>
          </nav>

          <span className={styles.footerMeta}>EnerVerse product demo</span>
        </div>
      </footer>

      <SectionNav
        items={homeMobileNav}
        className={styles.mobileNav}
        activeClassName={styles.activeMobileNav}
        ariaLabel="Mobile destinations"
      />
    </div>
  );
}
