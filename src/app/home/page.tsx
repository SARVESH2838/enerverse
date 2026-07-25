import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  BatteryCharging,
  Building2,
  CheckCircle2,
  ChevronRight,
  CircleGauge,
  Footprints,
  Grid3X3,
  Leaf,
  LogOut,
  PanelTop,
  ShieldCheck,
  Sparkles,
  SunMedium,
  Users,
  Wind,
  Zap,
} from "lucide-react";

import EnerVerseLogo from "@/components/gateway/EnerVerseLogo";
import { createClient } from "@/lib/supabase/server";

import { signOut } from "./actions";
import styles from "./home.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "EnerVerse Home | Intelligent Energy Ecosystem",
  description:
    "Explore the EnerVerse smart park, smart tile, solar, wind and command-centre ecosystem.",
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

  const metadata = user?.user_metadata as MetadataRecord | undefined;

  const email = user?.email ?? "Authenticated EnerVerse user";
  const displayName =
    readMetadataString(metadata, ["full_name", "name", "preferred_username"]) ??
    email.split("@")[0] ??
    "Explorer";

  const firstName = displayName.split(/\s+/)[0] || "Explorer";

  const avatarUrl = readMetadataString(metadata, [
    "avatar_url",
    "picture",
  ]);

  const userInitial = firstName.charAt(0).toUpperCase() || "E";

  return (
    <main className={styles.page}>
      <div className={styles.backgroundGrid} aria-hidden="true" />
      <div className={styles.ambientTop} aria-hidden="true" />
      <div className={styles.ambientBottom} aria-hidden="true" />

      <header className={styles.header}>
        <Link href="/home" className={styles.brandLink} aria-label="EnerVerse home">
          <EnerVerseLogo className={styles.brand} showTagline />
        </Link>

        <nav className={styles.nav} aria-label="Primary navigation">
          <Link className={styles.activeNav} href="/home">
            Home
          </Link>
          <a href="#systems">Ecosystem</a>
          <a href="#flow">Energy flow</a>
          <a href="#roadmap">Roadmap</a>
        </nav>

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

            <div>
              <strong>{firstName}</strong>
              <span>Explorer access</span>
            </div>
          </div>

          <form action={signOut}>
            <button className={styles.signOutButton} type="submit">
              <LogOut size={17} />
              <span>Sign out</span>
            </button>
          </form>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>
            <Sparkles size={16} />
            INTELLIGENT CLEAN-ENERGY ECOSYSTEM
          </div>

          <h1>
            One park.
            <span> Three energy streams.</span>
            <strong> One connected future.</strong>
          </h1>

          <p className={styles.heroDescription}>
            EnerVerse unifies human movement, solar generation and wind energy
            into one monitored public-space ecosystem designed for cleaner,
            safer and more resilient communities.
          </p>

          <div className={styles.heroActions}>
            <a className={styles.primaryAction} href="#systems">
              Explore the ecosystem
              <ArrowRight size={19} />
            </a>

            <a className={styles.secondaryAction} href="#flow">
              See how energy moves
              <ChevronRight size={18} />
            </a>
          </div>

          <div className={styles.trustLine}>
            <ShieldCheck size={18} />
            <span>
              Securely signed in as <strong>{email}</strong>
            </span>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.visualFrame}>
            <Image
              src="/images/enerverse-park-no-windmill-fixed.png"
              alt="EnerVerse smart park ecosystem"
              fill
              priority
              sizes="(max-width: 980px) 100vw, 52vw"
              className={styles.parkImage}
            />

            <div className={styles.visualShade} />

            <div className={styles.liveBadge}>
              <span className={styles.liveDot} />
              PROTOTYPE ECOSYSTEM ACTIVE
            </div>

            <article className={`${styles.floatCard} ${styles.tileCard}`}>
              <span className={styles.floatIcon}>
                <Footprints size={18} />
              </span>
              <div>
                <strong>Smart Tile</strong>
                <span>Human energy input</span>
              </div>
            </article>

            <article className={`${styles.floatCard} ${styles.solarCard}`}>
              <span className={styles.floatIcon}>
                <SunMedium size={18} />
              </span>
              <div>
                <strong>Solar Canopy</strong>
                <span>Daylight generation</span>
              </div>
            </article>

            <article className={`${styles.floatCard} ${styles.windCard}`}>
              <span className={styles.floatIcon}>
                <Wind size={18} />
              </span>
              <div>
                <strong>VAWT System</strong>
                <span>Urban wind capture</span>
              </div>
            </article>

            <div className={styles.visualCaption}>
              <span>ENERGY SOURCE MAP</span>
              <strong>Generation → Storage → Smart park services</strong>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.metrics} aria-label="EnerVerse overview">
        <article>
          <span className={styles.metricIcon}>
            <Zap size={20} />
          </span>
          <div>
            <strong>3</strong>
            <span>Renewable inputs</span>
          </div>
        </article>

        <article>
          <span className={styles.metricIcon}>
            <CircleGauge size={20} />
          </span>
          <div>
            <strong>1</strong>
            <span>Unified command centre</span>
          </div>
        </article>

        <article>
          <span className={styles.metricIcon}>
            <Grid3X3 size={20} />
          </span>
          <div>
            <strong>4</strong>
            <span>Connected system modules</span>
          </div>
        </article>

        <article>
          <span className={styles.metricIcon}>
            <CheckCircle2 size={20} />
          </span>
          <div>
            <strong>Live</strong>
            <span>Prototype experience</span>
          </div>
        </article>
      </section>

      <section id="systems" className={styles.section}>
        <div className={styles.sectionHeading}>
          <div>
            <span>01 / CORE SYSTEMS</span>
            <h2>Built as one ecosystem, not four disconnected inventions.</h2>
          </div>

          <p>
            Every module has a clear role: generate, condition, store, monitor
            or deliver energy where the park needs it.
          </p>
        </div>

        <div className={styles.systemGrid}>
          <Link
            href="/tile"
            className={`${styles.systemCard} ${styles.featuredSystem}`}
            aria-label="Open the EnerVerse Smart Tile scroll-assembly experience"
          >
            <div className={styles.systemTop}>
              <span className={styles.systemIcon}>
                <Footprints size={24} />
              </span>
              <span className={styles.nextBadge}>INTERACTIVE EXPERIENCE</span>
            </div>

            <div className={styles.featuredCardCopy}>
              <span className={styles.systemNumber}>01</span>
              <h3>Smart Tile System</h3>
              <p>
                A bistable electromagnetic floor tile that converts a footstep
                into multiple magnetic-flux changes, conditions the output and
                stores it for useful park loads.
              </p>
            </div>

            <div className={styles.systemTags}>
              <span>Snap-through</span>
              <span>Electromagnetic</span>
              <span>Supercapacitor</span>
            </div>

            <div className={styles.systemLink}>
              Enter the scroll-assembly experience
              <ArrowRight size={18} />
            </div>
          </Link>

          <article className={styles.systemCard}>
            <div className={styles.systemTop}>
              <span className={styles.systemIcon}>
                <SunMedium size={24} />
              </span>
              <span className={styles.statusBadge}>SOLAR</span>
            </div>

            <div>
              <span className={styles.systemNumber}>02</span>
              <h3>Solar Canopy</h3>
              <p>
                A public-space canopy concept combining solar collection,
                shading, cooling and intelligent performance monitoring.
              </p>
            </div>

            <div className={styles.systemTags}>
              <span>Canopy</span>
              <span>Cooling</span>
              <span>Monitoring</span>
            </div>
          </article>

          <article className={styles.systemCard}>
            <div className={styles.systemTop}>
              <span className={styles.systemIcon}>
                <Wind size={24} />
              </span>
              <span className={styles.statusBadge}>WIND</span>
            </div>

            <div>
              <span className={styles.systemNumber}>03</span>
              <h3>Vertical-Axis Wind</h3>
              <p>
                A compact VAWT concept designed for multidirectional urban wind
                and smooth visual integration into the EnerVerse park.
              </p>
            </div>

            <div className={styles.systemTags}>
              <span>VAWT</span>
              <span>Urban wind</span>
              <span>Low-noise</span>
            </div>
          </article>

          <article className={styles.systemCard}>
            <div className={styles.systemTop}>
              <span className={styles.systemIcon}>
                <CircleGauge size={24} />
              </span>
              <span className={styles.statusBadge}>CONTROL</span>
            </div>

            <div>
              <span className={styles.systemNumber}>04</span>
              <h3>Command Centre</h3>
              <p>
                The digital layer that connects generation, storage, usage,
                safety and community-facing information in one interface.
              </p>
            </div>

            <div className={styles.systemTags}>
              <span>Dashboard</span>
              <span>Priority loads</span>
              <span>Insights</span>
            </div>
          </article>
        </div>
      </section>

      <section id="flow" className={`${styles.section} ${styles.flowSection}`}>
        <div className={styles.sectionHeading}>
          <div>
            <span>02 / ENERGY FLOW</span>
            <h2>From environmental input to useful community power.</h2>
          </div>

          <p>
            The website explains the full energy journey without inventing live
            production claims before real sensors are connected.
          </p>
        </div>

        <div className={styles.flowTrack}>
          <article>
            <span className={styles.flowStep}>01</span>
            <div className={styles.flowIcon}>
              <Leaf size={24} />
            </div>
            <h3>Generate</h3>
            <p>Footsteps, sunlight and wind enter the ecosystem.</p>
          </article>

          <div className={styles.flowConnector} aria-hidden="true">
            <span />
          </div>

          <article>
            <span className={styles.flowStep}>02</span>
            <div className={styles.flowIcon}>
              <PanelTop size={24} />
            </div>
            <h3>Convert</h3>
            <p>Mechanical and environmental inputs become electrical output.</p>
          </article>

          <div className={styles.flowConnector} aria-hidden="true">
            <span />
          </div>

          <article>
            <span className={styles.flowStep}>03</span>
            <div className={styles.flowIcon}>
              <BatteryCharging size={24} />
            </div>
            <h3>Store</h3>
            <p>Conditioned energy is held for stable, useful delivery.</p>
          </article>

          <div className={styles.flowConnector} aria-hidden="true">
            <span />
          </div>

          <article>
            <span className={styles.flowStep}>04</span>
            <div className={styles.flowIcon}>
              <CircleGauge size={24} />
            </div>
            <h3>Monitor</h3>
            <p>The command centre makes system behaviour understandable.</p>
          </article>

          <div className={styles.flowConnector} aria-hidden="true">
            <span />
          </div>

          <article>
            <span className={styles.flowStep}>05</span>
            <div className={styles.flowIcon}>
              <Building2 size={24} />
            </div>
            <h3>Power</h3>
            <p>Energy supports lighting, information and priority park loads.</p>
          </article>
        </div>
      </section>

      <section className={`${styles.section} ${styles.impactSection}`}>
        <div className={styles.impactCopy}>
          <span>03 / PURPOSE</span>
          <h2>Powering people. Protecting planet.</h2>
          <p>
            EnerVerse is designed as more than an energy installation. It is a
            public-space platform where sustainability, wellness, learning and
            resilience are experienced together.
          </p>

          <div className={styles.impactChecks}>
            <span>
              <CheckCircle2 size={18} />
              Makes clean-energy systems visible and understandable
            </span>
            <span>
              <CheckCircle2 size={18} />
              Turns public participation into measurable engagement
            </span>
            <span>
              <CheckCircle2 size={18} />
              Supports smarter use of local renewable generation
            </span>
          </div>
        </div>

        <div className={styles.impactGrid}>
          <article>
            <Users size={25} />
            <strong>Community-first</strong>
            <span>Designed around people, activity and public value.</span>
          </article>

          <article>
            <Leaf size={25} />
            <strong>Climate-aware</strong>
            <span>Combines multiple renewable inputs in one place.</span>
          </article>

          <article>
            <Building2 size={25} />
            <strong>Urban-ready</strong>
            <span>Built as a scalable concept for campuses and public parks.</span>
          </article>

          <article>
            <ShieldCheck size={25} />
            <strong>Resilience-minded</strong>
            <span>Connects monitoring, safety and priority-load thinking.</span>
          </article>
        </div>
      </section>

      <section id="roadmap" className={`${styles.section} ${styles.roadmapSection}`}>
        <div className={styles.sectionHeading}>
          <div>
            <span>04 / WEBSITE ROADMAP</span>
            <h2>A focused build sequence, because chaos is not a methodology.</h2>
          </div>

          <p>
            We complete one polished experience at a time and reuse the same
            design system across every new section.
          </p>
        </div>

        <div className={styles.roadmap}>
          <article className={styles.completedStage}>
            <span>01</span>
            <div>
              <strong>Gateway and authentication</strong>
              <p>Premium entry, Google login and secure Supabase sessions.</p>
            </div>
            <CheckCircle2 size={21} />
          </article>

          <article className={styles.activeStage}>
            <span>02</span>
            <div>
              <strong>EnerVerse home</strong>
              <p>The ecosystem story, system map and navigation foundation.</p>
            </div>
            <span className={styles.stagePulse} />
          </article>

          <article>
            <span>03</span>
            <div>
              <strong>Smart Tile experience</strong>
              <p>Scroll-based assembly, disassembly and technical explanation.</p>
            </div>
            <ArrowRight size={21} />
          </article>

          <article>
            <span>04</span>
            <div>
              <strong>About the team</strong>
              <p>Sarvesh, Gowri, project mission, journey and future roadmap.</p>
            </div>
            <ArrowRight size={21} />
          </article>
        </div>
      </section>

      <footer className={styles.footer}>
        <div>
          <EnerVerseLogo className={styles.footerBrand} />
          <p>
            An intelligent clean-energy ecosystem for future-ready public
            spaces.
          </p>
        </div>

        <div className={styles.footerMeta}>
          <span>Gateway secured by Supabase Auth</span>
          <span>EnerVerse prototype experience</span>
        </div>
      </footer>
    </main>
  );
}
