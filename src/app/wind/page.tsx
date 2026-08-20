import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  Building2,
  CheckCircle2,
  CircleGauge,
  FlaskConical,
  Gauge,
  LogOut,
  Settings2,
  ShieldCheck,
  Wind,
  Wrench,
} from "lucide-react";

import { signOut } from "@/app/home/actions";
import EnerVerseLogo from "@/components/gateway/EnerVerseLogo";
import SectionNav from "@/components/navigation/SectionNav";
import WindLab from "@/components/wind/WindLab";
import {
  credibilityRules,
  deploymentFeatures,
  developmentTargets,
  evidenceItems,
  flapModes,
  validationKpis,
  windArchitecture,
} from "@/components/wind/wind-data";
import { createClient } from "@/lib/supabase/server";

import styles from "./wind.module.css";

export const dynamic = "force-dynamic";

const windDesktopNav = [
  { id: "airflow", label: "Airflow lab", href: "#airflow" },
  { id: "mechanism", label: "Mechanism", href: "#mechanism" },
  { id: "evidence", label: "Evidence", href: "#evidence" },
  { id: "deploy", label: "WindWall", href: "#deploy" },
];

const windMobileNav = [
  { id: "home-route", label: "Home", href: "/home", icon: "home" as const },
  { id: "airflow", label: "Airflow", href: "#airflow", icon: "wind" as const },
  { id: "mechanism", label: "Flap", href: "#mechanism", icon: "settings" as const },
  { id: "evidence", label: "Evidence", href: "#evidence", icon: "flask" as const },
];

export const metadata: Metadata = {
  title: "EnerVerse Wind | Adaptive Flapping WindWall",
  description:
    "Explore the EnerVerse adaptive flapping vertical-axis wind concept, interactive airflow laboratory and WindWall deployment architecture.",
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

export default async function WindPage() {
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
      <div className={styles.ambientOne} aria-hidden="true" />
      <div className={styles.ambientTwo} aria-hidden="true" />

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/home" className={styles.brandLink} aria-label="EnerVerse home">
            <EnerVerseLogo className={styles.brand} showTagline />
          </Link>

          <SectionNav
            items={windDesktopNav}
            className={styles.desktopNav}
            activeClassName={styles.activeNav}
            ariaLabel="Wind page navigation"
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
                <span>Wind experience</span>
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

            <p className={styles.eyebrow}>WIND / ADAPTIVE FLAPPING WINDWALL</p>
            <h1>
              Shape the airflow.
              <span>Let the mechanics adapt.</span>
            </h1>
            <p className={styles.heroDescription}>
              EnerVerse is developing a wall-integrated vertical-axis wind
              module around one focused research question: can a passive
              trailing-panel mechanism reduce adverse aerodynamic torque while
              preserving useful capture and providing a passive unloading path?
            </p>

            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#airflow">
                Control the airflow
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a className={styles.secondaryButton} href="#mechanism">
                Explore the flap states
              </a>
            </div>

            <div className={styles.heroFacts}>
              <article>
                <strong>3</strong>
                <span>proposed aerodynamic states</span>
              </article>
              <article>
                <strong>1</strong>
                <span>passive mechanism focus</span>
              </article>
              <article>
                <strong>A/B</strong>
                <span>validation against fixed rotor</span>
              </article>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <span className={styles.imageBadge}>CONCEPT VISUAL · R&D ARCHITECTURE</span>
            <div className={styles.heroImageFrame}>
              <Image
                src="/images/wind/enerverse-windwall-concept-hero.png"
                alt="Concept render of the EnerVerse Adaptive Flapping WindWall Turbine"
                fill
                priority
                className={styles.heroImage}
                sizes="(max-width: 980px) 100vw, 52vw"
              />
            </div>
            <div className={styles.heroCaption}>
              <div>
                <span>PRODUCT DIRECTION</span>
                <strong>Adaptive WindWall cartridge</strong>
              </div>
              <small>
                Visualizes the intended wall cap, enclosed service architecture
                and adaptive rotor. It is not certification evidence.
              </small>
            </div>
          </div>
        </section>

        <section id="airflow" className={styles.section}>
          <div className={styles.sectionLead}>
            <p className={styles.eyebrow}>01 / AIRFLOW LAB</p>
            <h2>Control the wind. Separate physics from marketing.</h2>
            <p>
              Change the simulated wind parameter, reverse the flow direction,
              add urban turbulence and switch between the proposed flap states.
              The visualization responds without pretending to be a measured
              power curve.
            </p>
          </div>
          <WindLab />
        </section>

        <section id="mechanism" className={`${styles.section} ${styles.mechanismSection}`}>
          <div className={styles.sectionLead}>
            <p className={styles.eyebrow}>02 / THE MECHANISM</p>
            <h2>One trailing panel. Three jobs.</h2>
            <p>
              The invention direction is not “a VAWT that flaps.” The research
              focus is a mechanically tuned, multi-state passive panel whose
              aerodynamic response may change with blade loading and rotor
              speed.
            </p>
          </div>

          <div className={styles.modeGrid}>
            {flapModes.map((mode, index) => (
              <article key={mode.id} className={index === 0 ? styles.modeFeatured : styles.modeCard}>
                <div className={styles.modeTop}>
                  <span>{mode.index}</span>
                  <small>{mode.provenance}</small>
                </div>
                <div className={styles.bladeDiagram} aria-hidden="true">
                  <span className={styles.rigidBlade} />
                  <span
                    className={styles.diagramFlap}
                    style={{ transform: `rotate(${mode.angle}deg)` }}
                  />
                  <i />
                </div>
                <h3>{mode.label}</h3>
                <p>{mode.description}</p>
              </article>
            ))}
          </div>

          <div className={styles.mechanismCallout}>
            <div className={styles.calloutIcon}>
              <Settings2 size={23} aria-hidden="true" />
            </div>
            <div>
              <span>MECHANICAL R&D DIRECTION</span>
              <strong>Torsion / flexure restoring force + magnetic detent + hard travel stops</strong>
              <p>
                The exact spring force, detent threshold, flap angle and
                speed-dependent unloading behaviour remain prototype-tuning
                variables, not finished specifications.
              </p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.architectureSection}`}>
          <div className={styles.sectionLead}>
            <p className={styles.eyebrow}>03 / ENERGY ARCHITECTURE</p>
            <h2>Design the rotor and electrical path as one system.</h2>
            <p>
              Generator rating does not manufacture wind. The architecture
              therefore starts with rotor behaviour and low-drag generation,
              then conditions the electrical output for the shared Energy Hub.
            </p>
          </div>

          <div className={styles.architectureGrid}>
            {windArchitecture.map((item) => (
              <article key={item.step} className={styles.architectureCard}>
                <div>
                  <span>{item.step}</span>
                  <small>{item.provenance}</small>
                </div>
                <h3>{item.label}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className={styles.flowStrip} aria-label="Wind energy flow">
            <div><Wind size={20} /><span>Airflow</span></div>
            <ArrowRight size={18} />
            <div><Gauge size={20} /><span>Adaptive rotor</span></div>
            <ArrowRight size={18} />
            <div><Settings2 size={20} /><span>PMG + DC stage</span></div>
            <ArrowRight size={18} />
            <div className={styles.flowPrimary}><CircleGauge size={20} /><span>Energy Hub</span></div>
          </div>
        </section>

        <section id="evidence" className={`${styles.section} ${styles.evidenceSection}`}>
          <div className={styles.evidenceIntro}>
            <div>
              <p className={styles.eyebrow}>04 / EVIDENCE BEFORE CLAIMS</p>
              <h2>The strongest asset is the prototype. The missing asset is the power curve.</h2>
            </div>
            <p>
              This page deliberately separates what exists from what still has
              to be experimentally demonstrated. That protects the project from
              impressive-looking numbers that the current evidence cannot yet support.
            </p>
          </div>

          <div className={styles.evidenceGrid}>
            {evidenceItems.map((item) => (
              <article key={item.title} className={styles.evidenceCard}>
                <div>
                  <FlaskConical size={20} aria-hidden="true" />
                  <span>{item.status}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.note}</p>
              </article>
            ))}
          </div>

          <div className={styles.credibilityPanel}>
            <div className={styles.credibilityHeading}>
              <ShieldCheck size={23} aria-hidden="true" />
              <div>
                <span>ENGINEERING CREDIBILITY</span>
                <strong>Claims stay behind the evidence.</strong>
              </div>
            </div>
            <div className={styles.credibilityList}>
              {credibilityRules.map((rule) => (
                <p key={rule}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  {rule}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section id="deploy" className={`${styles.section} ${styles.deploySection}`}>
          <div className={styles.deployVisual}>
            <Image
              src="/images/wind/enerverse-windwall-concept-hero.png"
              alt="EnerVerse WindWall deployment concept"
              fill
              className={styles.deployImage}
              sizes="(max-width: 980px) 100vw, 51vw"
            />
            <span>CONCEPT · PUBLIC-INFRASTRUCTURE MODULE</span>
          </div>

          <div className={styles.deployCopy}>
            <p className={styles.eyebrow}>05 / WINDWALL DEPLOYMENT</p>
            <h2>The wall should do more than hold the turbine.</h2>
            <p>
              The deployment concept turns the upper wall geometry, rotor
              position, service bay and replaceable turbine cartridge into one
              repeatable public-infrastructure module.
            </p>

            <div className={styles.deployFeatureList}>
              {deploymentFeatures.map((feature, index) => (
                <article key={feature.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.validationSection}`}>
          <div className={styles.validationTop}>
            <div>
              <p className={styles.eyebrow}>06 / THE EXPERIMENT THAT MATTERS</p>
              <h2>Fixed blade versus adaptive blade. Same turbine. Same wind.</h2>
            </div>
            <p>
              The adaptive flap earns its complexity only if it produces a
              repeatable advantage under controlled comparison. Everything else
              is decoration until this experiment exists.
            </p>
          </div>

          <div className={styles.abGrid}>
            <article className={styles.referenceRotor}>
              <span>CONTROL A</span>
              <h3>Fixed reference rotor</h3>
              <p>Same swept area, generator, shaft, bearing system and test condition.</p>
              <div className={styles.rotorGlyph} aria-hidden="true"><i /><i /><i /></div>
            </article>
            <div className={styles.vsBadge}>VS</div>
            <article className={styles.adaptiveRotor}>
              <span>TEST B</span>
              <h3>Adaptive flapping rotor</h3>
              <p>Only the passive trailing-panel architecture changes.</p>
              <div className={`${styles.rotorGlyph} ${styles.rotorGlyphAdaptive}`} aria-hidden="true"><i /><i /><i /></div>
            </article>
          </div>

          <div className={styles.validationBottom}>
            <div className={styles.kpiPanel}>
              <span>MEASURE THESE FIVE KPIs</span>
              <div>
                {validationKpis.map((kpi, index) => (
                  <p key={kpi}><strong>{String(index + 1).padStart(2, "0")}</strong>{kpi}</p>
                ))}
              </div>
            </div>

            <div className={styles.targetPanel}>
              <span>DEVELOPMENT TARGETS · NOT RESULTS</span>
              <div>
                {developmentTargets.map((target) => (
                  <article key={target.label}>
                    <small>{target.label}</small>
                    <strong>{target.value}</strong>
                    <p>{target.note}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.connectSection}`}>
          <div className={styles.connectCopy}>
            <p className={styles.eyebrow}>07 / CONNECT</p>
            <h2>Wind becomes useful when it joins the ecosystem.</h2>
            <p>
              The WindWall is not presented as a miniature power station. It is
              a complementary park-energy input intended to share storage,
              distribution and control infrastructure with Solar and Smart Tile.
            </p>
            <div className={styles.connectActions}>
              <Link className={styles.primaryButton} href="/home#flow">
                Return to unified energy flow
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link className={styles.secondaryButton} href="/solar">
                Compare Solar experience
              </Link>
            </div>
          </div>

          <div className={styles.connectDiagram}>
            <div className={styles.sourceColumn}>
              <div><Wind size={20} /><span>WindWall</span><small>R&D / PROTOTYPE</small></div>
              <div><Building2 size={20} /><span>Solar</span><small>PROTOTYPE + CONCEPT</small></div>
            </div>
            <ArrowRight className={styles.connectArrow} size={26} aria-hidden="true" />
            <div className={styles.hubCard}><CircleGauge size={24} /><strong>Energy Hub</strong><span>CONCEPT</span></div>
            <ArrowRight className={styles.connectArrow} size={26} aria-hidden="true" />
            <div className={styles.outputColumn}>
              <div><BatteryCharging size={20} /><span>Storage</span></div>
              <div><Activity size={20} /><span>Park loads</span></div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <EnerVerseLogo className={styles.footerBrand} showTagline />
            <p>Adaptive WindWall R&D · prototype-led engineering · transparent evidence.</p>
          </div>
          <nav aria-label="Wind footer navigation" className={styles.footerNav}>
            <a href="#airflow">Airflow lab</a>
            <a href="#mechanism">Mechanism</a>
            <a href="#evidence">Evidence</a>
            <a href="#deploy">WindWall</a>
          </nav>
        </div>
      </footer>

      <SectionNav
        items={windMobileNav}
        className={styles.mobileNav}
        activeClassName={styles.activeMobileNav}
        ariaLabel="Wind mobile navigation"
      />
    </div>
  );
}
