"use client";

import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  BatteryCharging,
  CheckCircle2,
  ChevronRight,
  CircuitBoard,
  Footprints,
  Gauge,
  Magnet,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import EnerVerseLogo from "@/components/gateway/EnerVerseLogo";

import styles from "./TileExperience.module.css";

type TileExperienceProps = {
  firstName: string;
};

type TilePartName =
  | "base"
  | "electronics"
  | "generator"
  | "mechanism"
  | "springs"
  | "support"
  | "surface";

const PART_NAMES: TilePartName[] = [
  "base",
  "electronics",
  "generator",
  "mechanism",
  "springs",
  "support",
  "surface",
];

const FINAL_Z: Record<TilePartName, number> = {
  base: 0,
  electronics: 34,
  generator: 72,
  mechanism: 108,
  springs: 142,
  support: 176,
  surface: 212,
};

const EXPLODED_STATE: Record<
  TilePartName,
  {
    x: number;
    y: number;
    z: number;
    rotationX: number;
    rotationY: number;
    rotationZ: number;
    scale: number;
  }
> = {
  base: {
    x: -250,
    y: 420,
    z: -90,
    rotationX: -18,
    rotationY: 8,
    rotationZ: -16,
    scale: 0.78,
  },
  electronics: {
    x: 310,
    y: 300,
    z: -25,
    rotationX: 16,
    rotationY: -12,
    rotationZ: 24,
    scale: 0.72,
  },
  generator: {
    x: -330,
    y: 165,
    z: 55,
    rotationX: -12,
    rotationY: 20,
    rotationZ: -18,
    scale: 0.76,
  },
  mechanism: {
    x: 340,
    y: 30,
    z: 125,
    rotationX: 18,
    rotationY: -16,
    rotationZ: 21,
    scale: 0.8,
  },
  springs: {
    x: -350,
    y: -90,
    z: 190,
    rotationX: -13,
    rotationY: 11,
    rotationZ: -22,
    scale: 0.74,
  },
  support: {
    x: 320,
    y: -245,
    z: 265,
    rotationX: 14,
    rotationY: -13,
    rotationZ: 18,
    scale: 0.79,
  },
  surface: {
    x: -250,
    y: -430,
    z: 365,
    rotationX: -20,
    rotationY: 14,
    rotationZ: -17,
    scale: 0.76,
  },
};

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(maximum, Math.max(minimum, value));
}

export default function TileExperience({
  firstName,
}: TileExperienceProps) {
  const pageRef = useRef<HTMLElement>(null);
  const assemblySectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const modelRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLSpanElement>(null);
  const energyPulseRef = useRef<HTMLSpanElement>(null);
  const tileGlowRef = useRef<HTMLSpanElement>(null);

  const partRefs = useRef<Record<TilePartName, HTMLDivElement | null>>({
    base: null,
    electronics: null,
    generator: null,
    mechanism: null,
    springs: null,
    support: null,
    surface: null,
  });

  const [steps, setSteps] = useState(0);
  const [walking, setWalking] = useState(false);
  const [pressed, setPressed] = useState(false);
  const pressTimerRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const page = pageRef.current;
    const section = assemblySectionRef.current;
    const pin = pinRef.current;
    const model = modelRef.current;
    const progressFill = progressFillRef.current;
    const energyPulse = energyPulseRef.current;
    const tileGlow = tileGlowRef.current;

    if (
      !page ||
      !section ||
      !pin ||
      !model ||
      !progressFill ||
      !energyPulse ||
      !tileGlow
    ) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const parts = PART_NAMES.reduce(
      (result, partName) => {
        const part = partRefs.current[partName];

        if (part) {
          result[partName] = part;
        }

        return result;
      },
      {} as Partial<Record<TilePartName, HTMLDivElement>>,
    );

    const context = gsap.context(() => {
      const labels = gsap.utils.toArray<HTMLElement>(
        "[data-tile-label]",
        pin,
      );

      const chapters = gsap.utils.toArray<HTMLElement>(
        "[data-assembly-chapter]",
        pin,
      );

      gsap.set(progressFill, {
        scaleY: 0,
        transformOrigin: "top center",
      });

      gsap.set(energyPulse, {
        opacity: 0,
        y: 95,
        scale: 0.75,
      });

      gsap.set(tileGlow, {
        opacity: 0,
        scale: 0.78,
      });

      gsap.set(labels, {
        opacity: 0,
        x: 24,
      });

      gsap.set(chapters, {
        opacity: 0.34,
        x: 0,
      });

      if (reduceMotion) {
        PART_NAMES.forEach((partName) => {
          const part = parts[partName];

          if (!part) {
            return;
          }

          gsap.set(part, {
            x: 0,
            y: 0,
            z: FINAL_Z[partName],
            rotationX: 0,
            rotationY: 0,
            rotationZ: 0,
            scale: 1,
            opacity: 1,
          });
        });

        gsap.set(labels, {
          opacity: 1,
          x: 0,
        });

        gsap.set(chapters, {
          opacity: 1,
        });

        gsap.set(progressFill, {
          scaleY: 1,
        });

        gsap.set(tileGlow, {
          opacity: 0.72,
          scale: 1,
        });

        return;
      }

      PART_NAMES.forEach((partName) => {
        const part = parts[partName];

        if (!part) {
          return;
        }

        gsap.set(part, {
          ...EXPLODED_STATE[partName],
          opacity: 0.12,
          transformOrigin: "50% 50%",
          willChange: "transform, opacity",
        });
      });

      gsap.set(model, {
        rotationX: 0,
        rotationY: 0,
        rotationZ: 0,
      });

      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.inOut",
        },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => (window.innerWidth < 760 ? "+=3900" : "+=5200"),
          pin,
          scrub: 1.05,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline.fromTo(
        progressFill,
        {
          scaleY: 0,
        },
        {
          scaleY: 1,
          duration: 10,
          ease: "none",
        },
        0,
      );

      timeline.to(
        chapters[0],
        {
          opacity: 1,
          duration: 0.35,
        },
        0,
      );

      timeline.to(
        parts.base!,
        {
          x: 0,
          y: 0,
          z: FINAL_Z.base,
          rotationX: 0,
          rotationY: 0,
          rotationZ: 0,
          scale: 1,
          opacity: 1,
          duration: 1.15,
        },
        0.35,
      );

      timeline.to(
        parts.electronics!,
        {
          x: 0,
          y: 0,
          z: FINAL_Z.electronics,
          rotationX: 0,
          rotationY: 0,
          rotationZ: 0,
          scale: 1,
          opacity: 1,
          duration: 1.05,
        },
        1.1,
      );

      timeline.to(
        labels[0],
        {
          opacity: 1,
          x: 0,
          duration: 0.45,
        },
        1.35,
      );

      timeline.to(
        chapters[0],
        {
          opacity: 0.34,
          duration: 0.25,
        },
        2.05,
      );

      timeline.to(
        chapters[1],
        {
          opacity: 1,
          duration: 0.35,
        },
        2.05,
      );

      timeline.to(
        parts.generator!,
        {
          x: 0,
          y: 0,
          z: FINAL_Z.generator,
          rotationX: 0,
          rotationY: 0,
          rotationZ: 0,
          scale: 1,
          opacity: 1,
          duration: 1.05,
        },
        2.15,
      );

      timeline.to(
        labels[1],
        {
          opacity: 1,
          x: 0,
          duration: 0.45,
        },
        2.45,
      );

      timeline.to(
        parts.mechanism!,
        {
          x: 0,
          y: 0,
          z: FINAL_Z.mechanism,
          rotationX: 0,
          rotationY: 0,
          rotationZ: 0,
          scale: 1,
          opacity: 1,
          duration: 1.05,
        },
        3.05,
      );

      timeline.to(
        labels[2],
        {
          opacity: 1,
          x: 0,
          duration: 0.45,
        },
        3.35,
      );

      timeline.to(
        chapters[1],
        {
          opacity: 0.34,
          duration: 0.25,
        },
        4,
      );

      timeline.to(
        chapters[2],
        {
          opacity: 1,
          duration: 0.35,
        },
        4,
      );

      timeline.to(
        parts.springs!,
        {
          x: 0,
          y: 0,
          z: FINAL_Z.springs,
          rotationX: 0,
          rotationY: 0,
          rotationZ: 0,
          scale: 1,
          opacity: 1,
          duration: 1,
        },
        4.05,
      );

      timeline.to(
        labels[3],
        {
          opacity: 1,
          x: 0,
          duration: 0.45,
        },
        4.35,
      );

      timeline.to(
        parts.support!,
        {
          x: 0,
          y: 0,
          z: FINAL_Z.support,
          rotationX: 0,
          rotationY: 0,
          rotationZ: 0,
          scale: 1,
          opacity: 1,
          duration: 1,
        },
        4.95,
      );

      timeline.to(
        labels[4],
        {
          opacity: 1,
          x: 0,
          duration: 0.45,
        },
        5.25,
      );

      timeline.to(
        parts.surface!,
        {
          x: 0,
          y: 0,
          z: FINAL_Z.surface,
          rotationX: 0,
          rotationY: 0,
          rotationZ: 0,
          scale: 1,
          opacity: 1,
          duration: 1.1,
        },
        5.85,
      );

      timeline.to(
        labels.slice(5),
        {
          opacity: 1,
          x: 0,
          duration: 0.45,
          stagger: 0.16,
        },
        6.15,
      );

      timeline.to(
        chapters[2],
        {
          opacity: 0.34,
          duration: 0.25,
        },
        6.9,
      );

      timeline.to(
        chapters[3],
        {
          opacity: 1,
          duration: 0.35,
        },
        6.9,
      );

      timeline.to(
        model,
        {
          rotationZ: -3,
          rotationY: 4,
          duration: 0.8,
        },
        6.95,
      );

      timeline.to(
        energyPulse,
        {
          opacity: 1,
          y: -95,
          scale: 1.05,
          duration: 1.25,
          ease: "power1.inOut",
        },
        7.15,
      );

      timeline.to(
        tileGlow,
        {
          opacity: 0.9,
          scale: 1,
          duration: 0.65,
        },
        7.55,
      );

      timeline.to(
        parts.surface!,
        {
          z: FINAL_Z.surface - 18,
          duration: 0.38,
          ease: "power2.in",
        },
        8.25,
      );

      timeline.to(
        parts.springs!,
        {
          scale: 0.88,
          z: FINAL_Z.springs - 8,
          duration: 0.38,
          ease: "power2.in",
        },
        8.25,
      );

      timeline.to(
        energyPulse,
        {
          opacity: 0,
          duration: 0.3,
        },
        8.55,
      );

      timeline.to(
        parts.surface!,
        {
          z: FINAL_Z.surface,
          duration: 0.48,
          ease: "back.out(1.6)",
        },
        8.62,
      );

      timeline.to(
        parts.springs!,
        {
          scale: 1,
          z: FINAL_Z.springs,
          duration: 0.48,
          ease: "back.out(1.6)",
        },
        8.62,
      );

      timeline.to(
        tileGlow,
        {
          opacity: 0.58,
          duration: 0.45,
        },
        9.08,
      );

      timeline.to(
        chapters[3],
        {
          opacity: 0.34,
          duration: 0.25,
        },
        9.25,
      );

      timeline.to(
        chapters[4],
        {
          opacity: 1,
          duration: 0.35,
        },
        9.25,
      );

      timeline.to(
        model,
        {
          rotationZ: 0,
          rotationY: 0,
          duration: 0.65,
        },
        9.3,
      );

      timeline.to(
        {},
        {
          duration: 0.7,
        },
        9.3,
      );
    }, page);

    ScrollTrigger.refresh();

    return () => {
      context.revert();
    };
  }, []);

  useEffect(() => {
    if (!walking) {
      return;
    }

    const interval = window.setInterval(() => {
      setSteps((currentSteps) => currentSteps + 1);
      setPressed(true);

      if (pressTimerRef.current) {
        window.clearTimeout(pressTimerRef.current);
      }

      pressTimerRef.current = window.setTimeout(() => {
        setPressed(false);
      }, 150);
    }, 420);

    return () => {
      window.clearInterval(interval);
    };
  }, [walking]);

  useEffect(() => {
    return () => {
      if (pressTimerRef.current) {
        window.clearTimeout(pressTimerRef.current);
      }
    };
  }, []);

  const addSteps = (amount: number) => {
    setSteps((currentSteps) => currentSteps + amount);
    setPressed(true);

    if (pressTimerRef.current) {
      window.clearTimeout(pressTimerRef.current);
    }

    pressTimerRef.current = window.setTimeout(() => {
      setPressed(false);
    }, 170);
  };

  const resetSimulator = () => {
    setWalking(false);
    setSteps(0);
    setPressed(false);
  };

  const simulator = useMemo(() => {
    const chargePercent = clamp(steps * 1.25, 0, 100);
    const capacitorVoltage = (chargePercent / 100) * 5.5;
    const outputReadiness = clamp((chargePercent - 18) / 82, 0, 1);
    const simulatedPower = outputReadiness * 5;

    let state = "Waiting for footsteps";

    if (chargePercent >= 100) {
      state = "Supercapacitor ready";
    } else if (chargePercent >= 65) {
      state = "Boost stage preparing";
    } else if (chargePercent >= 25) {
      state = "Energy accumulating";
    } else if (chargePercent > 0) {
      state = "Flux pulses detected";
    }

    return {
      chargePercent,
      capacitorVoltage,
      simulatedPower,
      state,
      ledReady: chargePercent >= 72,
    };
  }, [steps]);

  const meterStyle = {
    "--meter-value": `${simulator.chargePercent}%`,
  } as CSSProperties;

  return (
    <main ref={pageRef} className={styles.page}>
      <header className={styles.header}>
        <Link href="/home" className={styles.brandLink} aria-label="EnerVerse home">
          <EnerVerseLogo className={styles.brand} showTagline />
        </Link>

        <nav className={styles.nav} aria-label="Smart tile navigation">
          <Link href="/home">Home</Link>
          <a className={styles.activeNav} href="#assembly">
            Smart Tile
          </a>
          <a href="#simulator">Step Simulator</a>
        </nav>

        <div className={styles.headerUser}>
          <span className={styles.prototypeBadge}>PROTOTYPE EXPERIENCE</span>
          <span className={styles.userName}>{firstName}</span>
        </div>
      </header>

      <section className={styles.intro}>
        <div className={styles.introGlow} aria-hidden="true" />

        <div className={styles.introCopy}>
          <div className={styles.eyebrow}>
            <Sparkles size={16} />
            ENERVERSE SMART TILE SYSTEM
          </div>

          <h1>
            Walk.
            <span> Generate.</span>
            <strong> Store. Power.</strong>
          </h1>

          <p>
            Scroll through the internal architecture of a bistable
            electromagnetic energy tile. Every part assembles into place as you
            move down and reverses naturally when you scroll back up.
          </p>

          <div className={styles.introActions}>
            <a href="#assembly" className={styles.primaryAction}>
              Begin assembly
              <ArrowDown size={18} />
            </a>

            <Link href="/home" className={styles.secondaryAction}>
              <ArrowLeft size={18} />
              Return home
            </Link>
          </div>
        </div>

        <div className={styles.introDiagram} aria-hidden="true">
          <div className={styles.introShowcase}>
            <div className={styles.introShowcaseGlow} />
            <div className={styles.introImageStage}>
              <Image
                src="/images/smart-tile/exploded-smart-tile-showcase.png"
                alt=""
                width={1115}
                height={1578}
                priority
                className={styles.introShowcaseImage}
                sizes="(max-width: 900px) 76vw, 520px"
              />
            </div>
          </div>
        </div>

        <a href="#assembly" className={styles.scrollCue}>
          <span>SCROLL TO ASSEMBLE</span>
          <ArrowDown size={18} />
        </a>
      </section>

      <section
        id="assembly"
        ref={assemblySectionRef}
        className={styles.assemblySection}
      >
        <div ref={pinRef} className={styles.assemblyPin}>
          <div className={styles.assemblyGrid}>
            <aside className={styles.assemblyCopy}>
              <span className={styles.sectionIndex}>01 / SCROLL ASSEMBLY</span>

              <h2>Seven systems become one intelligent surface.</h2>

              <p>
                The visual model follows the prototype architecture rather than
                pretending every hidden mechanism is already a production-ready
                industrial design.
              </p>

              <div className={styles.chapterList}>
                <article data-assembly-chapter>
                  <span>01</span>
                  <div>
                    <strong>Foundation</strong>
                    <p>Base, rectification and storage enter first.</p>
                  </div>
                </article>

                <article data-assembly-chapter>
                  <span>02</span>
                  <div>
                    <strong>Generation</strong>
                    <p>Magnet shuttle and copper coil align.</p>
                  </div>
                </article>

                <article data-assembly-chapter>
                  <span>03</span>
                  <div>
                    <strong>Mechanical core</strong>
                    <p>Snap mechanism, springs and support lock in.</p>
                  </div>
                </article>

                <article data-assembly-chapter>
                  <span>04</span>
                  <div>
                    <strong>Energy event</strong>
                    <p>A simulated step compresses the assembled tile.</p>
                  </div>
                </article>

                <article data-assembly-chapter>
                  <span>05</span>
                  <div>
                    <strong>Complete system</strong>
                    <p>The tile is ready for the prototype simulator.</p>
                  </div>
                </article>
              </div>
            </aside>

            <div className={styles.modelColumn}>
              <div className={styles.modelViewport}>
                <span ref={tileGlowRef} className={styles.tileGlow} />

                <div ref={modelRef} className={styles.tileModel}>
                  <div
                    ref={(element) => {
                      partRefs.current.base = element;
                    }}
                    data-tile-part
                    data-part="base"
                    className={`${styles.tilePart} ${styles.basePart}`}
                  >
                    <div className={styles.basePlate}>
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>

                  <div
                    ref={(element) => {
                      partRefs.current.electronics = element;
                    }}
                    data-tile-part
                    data-part="electronics"
                    className={`${styles.tilePart} ${styles.electronicsPart}`}
                  >
                    <div className={styles.pcbBoard}>
                      <span className={styles.pcbTraceOne} />
                      <span className={styles.pcbTraceTwo} />
                      <span className={styles.pcbChipOne} />
                      <span className={styles.pcbChipTwo} />
                    </div>

                    <div className={styles.supercapacitor}>
                      <span />
                    </div>

                    <div className={styles.boostBoard}>
                      <span />
                      <span />
                    </div>

                    <div className={styles.ledLamp}>
                      <span className={styles.ledBulb} />
                      <span className={styles.ledStem} />
                    </div>
                  </div>

                  <div
                    ref={(element) => {
                      partRefs.current.generator = element;
                    }}
                    data-tile-part
                    data-part="generator"
                    className={`${styles.tilePart} ${styles.generatorPart}`}
                  >
                    <div className={styles.copperCoil}>
                      {Array.from({ length: 9 }, (_, index) => (
                        <span
                          key={`coil-${index}`}
                          style={
                            {
                              "--coil-index": index,
                            } as CSSProperties
                          }
                        />
                      ))}
                    </div>

                    <div className={styles.magnetShuttle}>
                      <span className={styles.magnetNorth}>N</span>
                      <span className={styles.magnetSouth}>S</span>
                    </div>
                  </div>

                  <div
                    ref={(element) => {
                      partRefs.current.mechanism = element;
                    }}
                    data-tile-part
                    data-part="mechanism"
                    className={`${styles.tilePart} ${styles.mechanismPart}`}
                  >
                    <div className={styles.snapFrame}>
                      <span className={styles.frameBarOne} />
                      <span className={styles.frameBarTwo} />
                      <span className={styles.frameBarThree} />
                      <span className={styles.frameBarFour} />
                      <span className={styles.frameHub} />
                    </div>
                  </div>

                  <div
                    ref={(element) => {
                      partRefs.current.springs = element;
                    }}
                    data-tile-part
                    data-part="springs"
                    className={`${styles.tilePart} ${styles.springsPart}`}
                  >
                    <span className={`${styles.spring} ${styles.springOne}`} />
                    <span className={`${styles.spring} ${styles.springTwo}`} />
                    <span className={`${styles.spring} ${styles.springThree}`} />
                    <span className={`${styles.spring} ${styles.springFour}`} />
                  </div>

                  <div
                    ref={(element) => {
                      partRefs.current.support = element;
                    }}
                    data-tile-part
                    data-part="support"
                    className={`${styles.tilePart} ${styles.supportPart}`}
                  >
                    <div className={styles.supportPlate}>
                      <span className={styles.supportGrainOne} />
                      <span className={styles.supportGrainTwo} />
                    </div>
                  </div>

                  <div
                    ref={(element) => {
                      partRefs.current.surface = element;
                    }}
                    data-tile-part
                    data-part="surface"
                    className={`${styles.tilePart} ${styles.surfacePart}`}
                  >
                    <div className={styles.walkingSurface}>
                      <span className={styles.surfaceGrid} />
                      <span className={`${styles.surfaceLed} ${styles.surfaceLedOne}`} />
                      <span className={`${styles.surfaceLed} ${styles.surfaceLedTwo}`} />
                      <span className={`${styles.surfaceLed} ${styles.surfaceLedThree}`} />
                      <span className={`${styles.surfaceLed} ${styles.surfaceLedFour}`} />
                      <Footprints className={styles.surfaceFootprint} size={52} />
                    </div>
                  </div>

                  <span ref={energyPulseRef} className={styles.energyPulse} />
                </div>
              </div>

              <div className={styles.modelStatus}>
                <span className={styles.statusDot} />
                SCROLL-SYNCHRONISED PROTOTYPE MODEL
              </div>
            </div>

            <aside className={styles.labelsColumn}>
              <span className={styles.labelsTitle}>SYSTEM LAYERS</span>

              <article data-tile-label>
                <span>01</span>
                <div>
                  <strong>Electronics + storage</strong>
                  <p>Rectifier, supercapacitor, boost stage and lamp.</p>
                </div>
              </article>

              <article data-tile-label>
                <span>02</span>
                <div>
                  <strong>Coil generator</strong>
                  <p>Magnet movement creates changing magnetic flux.</p>
                </div>
              </article>

              <article data-tile-label>
                <span>03</span>
                <div>
                  <strong>Bistable mechanism</strong>
                  <p>Snap-through geometry creates a rapid release event.</p>
                </div>
              </article>

              <article data-tile-label>
                <span>04</span>
                <div>
                  <strong>Compression springs</strong>
                  <p>Four corner supports receive the user load.</p>
                </div>
              </article>

              <article data-tile-label>
                <span>05</span>
                <div>
                  <strong>Support plate</strong>
                  <p>Structural layer distributes pressure across the tile.</p>
                </div>
              </article>

              <article data-tile-label>
                <span>06</span>
                <div>
                  <strong>Walking surface</strong>
                  <p>Durable top layer designed for repeated footsteps.</p>
                </div>
              </article>

              <article data-tile-label>
                <span>07</span>
                <div>
                  <strong>Complete energy path</strong>
                  <p>Mechanical input becomes a stored electrical output.</p>
                </div>
              </article>
            </aside>
          </div>

          <div className={styles.progressRail} aria-hidden="true">
            <span ref={progressFillRef} className={styles.progressFill} />
          </div>

          <div className={styles.scrollDirection}>
            <ArrowDown size={17} />
            Scroll down to assemble · scroll up to disassemble
          </div>
        </div>
      </section>

      <section id="simulator" className={styles.simulatorSection}>
        <div className={styles.simulatorHeading}>
          <div>
            <span className={styles.sectionIndex}>02 / PROTOTYPE SIMULATOR</span>
            <h2>Turn footsteps into a visible energy story.</h2>
          </div>

          <p>
            This is a front-end demonstration model, not live sensor data. The
            exact voltage, power and storage calculations will be replaced when
            the hardware and calibration data are connected.
          </p>
        </div>

        <div className={styles.simulatorGrid}>
          <div className={styles.stepConsole}>
            <div className={styles.consoleTop}>
              <div>
                <span>SIMULATED TILE INPUT</span>
                <strong>{simulator.state}</strong>
              </div>

              <span className={styles.prototypeTag}>UI PROTOTYPE</span>
            </div>

            <button
              type="button"
              className={`${styles.stepPad} ${
                pressed ? styles.stepPadPressed : ""
              }`}
              onClick={() => addSteps(1)}
            >
              <span className={styles.stepRipple} />
              <Footprints size={55} />
              <strong>STEP ON TILE</strong>
              <span>Click to create one simulated footstep</span>
            </button>

            <div className={styles.consoleControls}>
              <button type="button" onClick={() => addSteps(10)}>
                <Zap size={17} />
                Add 10 steps
              </button>

              <button
                type="button"
                onClick={() => setWalking((current) => !current)}
              >
                {walking ? <Pause size={17} /> : <Play size={17} />}
                {walking ? "Pause walk" : "Simulate walk"}
              </button>

              <button type="button" onClick={resetSimulator}>
                <RotateCcw size={17} />
                Reset
              </button>
            </div>
          </div>

          <div className={styles.simulatorDashboard}>
            <div className={styles.dashboardHeader}>
              <div>
                <span>REAL-TIME DISPLAY</span>
                <strong>Prototype energy dashboard</strong>
              </div>

              <span
                className={`${styles.ledIndicator} ${
                  simulator.ledReady ? styles.ledIndicatorReady : ""
                }`}
              >
                <span />
                {simulator.ledReady ? "LED READY" : "CHARGING"}
              </span>
            </div>

            <div className={styles.metricCards}>
              <article>
                <Footprints size={22} />
                <span>STEPS</span>
                <strong>{steps.toLocaleString()}</strong>
              </article>

              <article>
                <BatteryCharging size={22} />
                <span>CAPACITOR</span>
                <strong>{simulator.capacitorVoltage.toFixed(2)} V</strong>
              </article>

              <article>
                <Gauge size={22} />
                <span>OUTPUT MODEL</span>
                <strong>{simulator.simulatedPower.toFixed(2)} W</strong>
              </article>
            </div>

            <div className={styles.chargePanel}>
              <div className={styles.chargeText}>
                <span>SIMULATED STORAGE LEVEL</span>
                <strong>{Math.round(simulator.chargePercent)}%</strong>
              </div>

              <div className={styles.chargeTrack}>
                <span style={meterStyle} />
              </div>

              <div className={styles.chargeScale}>
                <span>0 V</span>
                <span>5.5 V TARGET</span>
              </div>
            </div>

            <div className={styles.energyPath}>
              <article>
                <Footprints size={20} />
                <span>Step</span>
              </article>
              <ChevronRight size={17} />
              <article>
                <Magnet size={20} />
                <span>Flux</span>
              </article>
              <ChevronRight size={17} />
              <article>
                <CircuitBoard size={20} />
                <span>Rectify</span>
              </article>
              <ChevronRight size={17} />
              <article>
                <BatteryCharging size={20} />
                <span>Store</span>
              </article>
              <ChevronRight size={17} />
              <article>
                <Zap size={20} />
                <span>Power</span>
              </article>
            </div>

            <div className={styles.simulationNote}>
              <ShieldCheck size={18} />
              <span>
                Values are deliberately labelled as simulated until hardware
                measurements replace the prototype model.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.nextSection}>
        <div>
          <span className={styles.sectionIndex}>NEXT BUILD</span>
          <h2>Exact sensor counting comes after the visual prototype.</h2>
          <p>
            The next engineering stage will connect ESP32 or Arduino events,
            measured voltage, calibrated energy per step and persistent
            Supabase records to this interface.
          </p>
        </div>

        <div className={styles.nextChecklist}>
          <span>
            <CheckCircle2 size={18} />
            Scroll assembly experience
          </span>
          <span>
            <CheckCircle2 size={18} />
            Reversible disassembly
          </span>
          <span>
            <CheckCircle2 size={18} />
            Prototype step simulator
          </span>
          <span className={styles.pendingItem}>
            <Activity size={18} />
            Hardware sensor integration
          </span>
        </div>
      </section>

      <footer className={styles.footer}>
        <Link href="/home">
          <ArrowLeft size={17} />
          Return to EnerVerse Home
        </Link>

        <span>Smart Tile prototype experience · EnerVerse</span>
      </footer>
    </main>
  );
}
