import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  CircleGauge,
  Activity,
  Building2,
  Leaf,
  LogOut,
  ShieldCheck,
  SunMedium,
} from "lucide-react";

import EnerVerseLogo from "@/components/gateway/EnerVerseLogo";
import SectionNav from "@/components/navigation/SectionNav";
import SolarSimulator from "@/components/solar/SolarSimulator";
import {
  credibilityRules,
  deploymentUses,
  solarArchitecture,
} from "@/components/solar/solar-data";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/home/actions";

import styles from "./solar.module.css";

export const dynamic = "force-dynamic";

const solarDesktopNav = [
  { id: "capture", label: "Capture", href: "#capture" },
  { id: "understand", label: "Understand", href: "#understand" },
  { id: "prototype", label: "Prototype", href: "#prototype" },
  { id: "deploy", label: "Deploy", href: "#deploy" },
];

const solarMobileNav = [
  { id: "capture", label: "Capture", href: "#capture" },
  { id: "understand", label: "System", href: "#understand" },
  { id: "prototype", label: "Prototype", href: "#prototype" },
  { id: "deploy", label: "Deploy", href: "#deploy" },
];

export const metadata: Metadata = {
  title: "EnerVerse Solar | Adaptive Solar Canopy",
  description:
    "Explore the EnerVerse solar prototype, interactive sun-path simulation and adaptive solar-canopy deployment concept.",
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

export default async function SolarPage() {
  const supabase = await createClient();
  const { data: claimData, error: claimError } = await supabase.auth.getClaims();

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
  const avatarUrl = readMetadataString(metadata, ["avatar_url", "picture"]);
  const userInitial = firstName.charAt(0).toUpperCase() || "E";

  return (
    <div className={styles.page}>
      <div className={styles.ambientSun} aria-hidden="true" />
      <div className={styles.ambientGreen} aria-hidden="true" />

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/home" className={styles.brandLink} aria-label="EnerVerse home">
            <EnerVerseLogo className={styles.brand} showTagline />
          </Link>

          <SectionNav
            items={solarDesktopNav}
            className={styles.desktopNav}
            activeClassName={styles.activeNav}
            ariaLabel="Solar page navigation"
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
                <span>Solar experience</span>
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

            <p className={styles.eyebrow}>SOLAR / ADAPTIVE CANOPY SYSTEM</p>
            <h1>
              Capture sunlight.
              <span>Make every watt understandable.</span>
            </h1>
            <p className={styles.heroDescription}>
              EnerVerse treats solar as more than a panel on a roof. The
              physical prototype demonstrates generation and monitoring, while
              the canopy concept explores thermal management, serviceable
              control electronics and direct integration with the park Energy
              Hub.
            </p>

            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#capture">
                Move the sun
                <SunMedium size={18} aria-hidden="true" />
              </a>
              <a className={styles.secondaryButton} href="#prototype">
                See physical prototype
              </a>
            </div>

            <div className={styles.provenanceRow}>
              <span><CheckCircle2 size={14} /> PHYSICAL PROTOTYPE</span>
              <span><ShieldCheck size={14} /> CONCEPTS LABELED</span>
              <span><CircleGauge size={14} /> NO LIVE TELEMETRY</span>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.conceptFrame}>
              <span className={styles.imageBadge}>CONCEPT VISUAL</span>
              <Image
                src="/images/solar/enerverse-solar-canopy-concept.png"
                alt="EnerVerse smart solar canopy concept render"
                fill
                priority
                className={styles.heroImage}
                sizes="(max-width: 980px) 100vw, 52vw"
              />
              <div className={styles.imageCaption}>
                <strong>Adaptive solar canopy</strong>
                <span>Illustrative product architecture, not final manufacturing stack</span>
              </div>
            </div>

            <div className={styles.prototypePreview}>
              <div className={styles.previewImage}>
                <Image
                  src="/images/solar/enerverse-solar-prototype.png"
                  alt="Physical EnerVerse solar prototype"
                  fill
                  className={styles.previewPhoto}
                  sizes="220px"
                />
              </div>
              <div>
                <span>PROTOTYPE</span>
                <strong>Physical hardware exists.</strong>
                <small>Generation, electronics and onboard display visible.</small>
              </div>
            </div>
          </div>
        </section>

        <section id="capture" className={styles.section}>
          <div className={styles.sectionLead}>
            <p className={styles.eyebrow}>01 / CAPTURE</p>
            <h2>Move the sun. Watch the system respond.</h2>
            <p>
              The simulator turns solar geometry into something visible. Drag
              from morning to evening and change the sky condition to see a
              simplified irradiance model and qualitative Energy Hub response.
            </p>
          </div>
          <SolarSimulator />
        </section>

        <section id="understand" className={`${styles.section} ${styles.understandSection}`}>
          <div className={styles.sectionLead}>
            <p className={styles.eyebrow}>02 / UNDERSTAND</p>
            <h2>Separate the photovoltaic module from the smart system around it.</h2>
            <p>
              The engineering direction keeps the hot, weather-exposed PV and
              thermal stack simple, while sensing, optimization and
              communications move into a protected serviceable module.
            </p>
          </div>

          <div className={styles.architectureGrid}>
            {solarArchitecture.map((item) => (
              <article key={item.step} className={styles.architectureCard}>
                <div className={styles.architectureTop}>
                  <span>{item.step}</span>
                  <small className={item.provenance === "PROTOTYPE" ? styles.prototypePill : styles.conceptPill}>
                    {item.provenance}
                  </small>
                </div>
                <h3>{item.label}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className={styles.flowStrip} aria-label="Solar energy flow">
            <div><SunMedium size={20} /><span>Sunlight</span></div>
            <ArrowRight size={18} />
            <div><Building2 size={20} /><span>PV module</span></div>
            <ArrowRight size={18} />
            <div><Activity size={20} /><span>DC optimizer</span></div>
            <ArrowRight size={18} />
            <div className={styles.flowPrimary}><CircleGauge size={20} /><span>Energy Hub</span></div>
          </div>
        </section>

        <section id="prototype" className={`${styles.section} ${styles.prototypeSection}`}>
          <div className={styles.prototypeGrid}>
            <div className={styles.prototypePhotoFrame}>
              <span className={styles.imageBadge}>PHYSICAL PROTOTYPE</span>
              <Image
                src="/images/solar/enerverse-solar-prototype.png"
                alt="Physical EnerVerse solar prototype with PV panel, electronics and onboard electrical display"
                fill
                className={styles.prototypeImage}
                sizes="(max-width: 980px) 100vw, 56vw"
              />
            </div>

            <div className={styles.prototypeCopy}>
              <p className={styles.eyebrow}>03 / PROTOTYPE EVIDENCE</p>
              <h2>Show the hardware before selling the future.</h2>
              <p>
                The uploaded prototype photograph visibly shows a photovoltaic
                panel, power electronics, control hardware and an onboard
                electrical display. The photograph is treated as prototype
                evidence, not as a standardized laboratory performance report.
              </p>

              <div className={styles.evidenceList}>
                <div>
                  <CheckCircle2 size={18} />
                  <span><strong>PV generation hardware</strong> physically integrated into the demonstrator.</span>
                </div>
                <div>
                  <CheckCircle2 size={18} />
                  <span><strong>Electrical monitoring</strong> visible through the onboard display.</span>
                </div>
                <div>
                  <CheckCircle2 size={18} />
                  <span><strong>Power / control electronics</strong> mounted below the panel for access.</span>
                </div>
              </div>

              <div className={styles.snapshotNote}>
                <ShieldCheck size={19} aria-hidden="true" />
                <p>
                  <strong>Evidence rule:</strong> values visible in a single photo
                  are not automatically treated as calibrated benchmark data.
                  Formal efficiency claims require a repeatable test setup.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="deploy" className={`${styles.section} ${styles.deploySection}`}>
          <div className={styles.deployIntro}>
            <div>
              <p className={styles.eyebrow}>04 / DEPLOYMENT CONCEPT</p>
              <h2>A solar surface that also earns its place in the park.</h2>
            </div>
            <p>
              Instead of consuming extra land for a standalone array, the
              canopy concept uses the same surface for shade, shelter and
              renewable generation. Every item in this section is a future
              deployment concept, not a claim about the current prototype.
            </p>
          </div>

          <div className={styles.deployGrid}>
            <article className={styles.deployFeature}>
              <div className={styles.deployIcon}><SunMedium size={26} /></div>
              <span className={styles.conceptPill}>CONCEPT</span>
              <h3>Thermal management</h3>
              <p>
                Heat spreading and cooling channels are investigated only if
                their net electrical benefit justifies pumping energy, cost and
                maintenance.
              </p>
            </article>
            <article className={styles.deployFeature}>
              <div className={styles.deployIcon}><Activity size={26} /></div>
              <span className={styles.conceptPill}>CONCEPT</span>
              <h3>Serviceable intelligence</h3>
              <p>
                Sensors, MPPT / DC optimization and communications sit in a
                protected replaceable module rather than inside the hot panel laminate.
              </p>
            </article>
            <article className={styles.deployFeature}>
              <div className={styles.deployIcon}><Building2 size={26} /></div>
              <span className={styles.conceptPill}>CONCEPT</span>
              <h3>Multi-use structure</h3>
              <p>
                The same canopy can provide shade and support future rainwater
                management or cleaning strategies without pretending those
                subsystems are already validated.
              </p>
            </article>
          </div>

          <div className={styles.useCases}>
            {deploymentUses.map((use) => (
              <span key={use}><Leaf size={15} />{use}</span>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.credibilitySection}`}>
          <div className={styles.credibilityPanel}>
            <div>
              <span className={styles.credibilityIcon}><ShieldCheck size={26} /></span>
              <p className={styles.eyebrow}>ENGINEERING CREDIBILITY</p>
              <h2>Measured, modeled and conceptual are different things.</h2>
            </div>
            <div className={styles.ruleList}>
              {credibilityRules.map((rule) => (
                <p key={rule}><CheckCircle2 size={17} />{rule}</p>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.connectSection}`}>
          <div className={styles.connectPanel}>
            <div>
              <p className={styles.eyebrow}>05 / CONNECT</p>
              <h2>Solar is one input, not the entire EnerVerse story.</h2>
              <p>
                The final system combines Solar, Smart Tile and Wind in
                parallel before storage and selected park loads. The dedicated
                unified-flow experience comes next.
              </p>
            </div>

            <div className={styles.connectFlow}>
              <span><SunMedium size={18} /> Solar</span>
              <span><CircleGauge size={18} /> Energy Hub</span>
              <span><BatteryCharging size={18} /> Storage</span>
              <span><Leaf size={18} /> Park loads</span>
            </div>

            <div className={styles.connectActions}>
              <Link className={styles.primaryButton} href="/home#flow">
                View unified flow
                <ArrowRight size={17} />
              </Link>
              <Link className={styles.secondaryButton} href="/home">
                Back to Smart Park
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <EnerVerseLogo className={styles.footerBrand} showTagline />
          <p>Solar prototype + adaptive canopy R&amp;D experience</p>
          <Link href="/home" className={styles.footerLink}>
            Master Smart Park <ArrowRight size={14} />
          </Link>
        </div>
      </footer>

      <SectionNav
        items={solarMobileNav}
        className={styles.mobileNav}
        activeClassName={styles.activeMobileNav}
        ariaLabel="Solar mobile navigation"
      />
    </div>
  );
}
