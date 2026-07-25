"use client";

import {
  type MouseEvent as ReactMouseEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import {
  ArrowRight,
  Building2,
  Leaf,
  Mail,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";

import CinematicPark from "./CinematicPark";
import EnerVerseLogo from "./EnerVerseLogo";

export default function GatewayPage() {
  const router = useRouter();

  const rootRef = useRef<HTMLElement>(null);
  const introMarkRef = useRef<HTMLDivElement>(null);
  const finalBrandRef = useRef<HTMLDivElement>(null);
  const parkRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const primaryButtonRef = useRef<HTMLButtonElement>(null);

  const [notice, setNotice] = useState("");
  const [isEntering, setIsEntering] = useState(false);

  useEffect(() => {
    let context: gsap.Context | undefined;

    const animationFrame = requestAnimationFrame(() => {
      const root = rootRef.current;
      const introMark = introMarkRef.current;
      const finalBrand = finalBrandRef.current;

      if (!root || !introMark || !finalBrand) {
        return;
      }

      context = gsap.context(() => {
        const introBox = introMark.getBoundingClientRect();
        const finalBox = finalBrand.getBoundingClientRect();

        const introCentreX = introBox.left + introBox.width / 2;
        const introCentreY = introBox.top + introBox.height / 2;
        const finalCentreX = finalBox.left + finalBox.width / 2;
        const finalCentreY = finalBox.top + finalBox.height / 2;

        const destinationX = finalCentreX - introCentreX;
        const destinationY = finalCentreY - introCentreY;
        const destinationScale = finalBox.width / introBox.width;

        gsap.set(finalBrand, { autoAlpha: 0 });

        gsap.set(".gateway-content > *", {
          autoAlpha: 0,
          y: 24,
        });

        gsap.set(".gateway-card", {
          autoAlpha: 0,
          x: 62,
          scale: 0.975,
        });

        gsap.set(".park-visual", {
          autoAlpha: 0,
          y: 22,
        });

        gsap.set(".feature-strip", {
          autoAlpha: 0,
          y: 16,
        });

        gsap.set(".intro-subtitle", {
          autoAlpha: 0,
          y: 9,
        });

        const timeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        timeline
          .fromTo(
            introMark,
            {
              autoAlpha: 0,
              scale: 0.9,
              filter: "blur(12px)",
            },
            {
              autoAlpha: 1,
              scale: 1,
              filter: "blur(0px)",
              duration: 0.85,
            },
          )
          .fromTo(
            ".intro-logo .logo-vmark",
            {
              scale: 0.25,
              rotation: -16,
              transformOrigin: "50% 70%",
            },
            {
              scale: 1,
              rotation: 0,
              duration: 0.72,
              ease: "back.out(1.75)",
            },
            0.24,
          )
          .to(
            ".intro-subtitle",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.48,
            },
            0.58,
          )
          .to(
            ".intro-subtitle",
            {
              autoAlpha: 0,
              y: -7,
              duration: 0.28,
            },
            1.28,
          )
          .to(
            introMark,
            {
              x: destinationX,
              y: destinationY,
              scale: destinationScale,
              duration: 1.25,
              ease: "power4.inOut",
            },
            1.16,
          )
          .to(
            ".intro-energy-flash",
            {
              scaleX: 1,
              autoAlpha: 0,
              duration: 0.8,
              ease: "power2.inOut",
            },
            1.27,
          )
          .set(finalBrand, { autoAlpha: 1 }, 2.38)
          .set(introMark, { autoAlpha: 0 }, 2.38)
          .to(
            ".park-visual",
            {
              autoAlpha: 1,
              y: 0,
              duration: 1,
            },
            1.82,
          )
          .to(
            ".gateway-content > *",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.68,
              stagger: 0.09,
            },
            2.28,
          )
          .to(
            ".gateway-card",
            {
              autoAlpha: 1,
              x: 0,
              scale: 1,
              duration: 0.9,
              ease: "power4.out",
            },
            2.38,
          )
          .to(
            ".feature-strip",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.65,
            },
            2.76,
          );
      }, root);
    });

    return () => {
      cancelAnimationFrame(animationFrame);
      context?.revert();
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const park = parkRef.current;
    const card = cardRef.current;

    if (!root || !park || !card) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const supportsFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    if (reduceMotion || !supportsFinePointer) {
      return;
    }

    const moveParkX = gsap.quickTo(park, "x", {
      duration: 0.8,
      ease: "power3.out",
    });

    const moveParkY = gsap.quickTo(park, "y", {
      duration: 0.8,
      ease: "power3.out",
    });

    const rotateCardX = gsap.quickTo(card, "rotationX", {
      duration: 0.5,
      ease: "power3.out",
    });

    const rotateCardY = gsap.quickTo(card, "rotationY", {
      duration: 0.5,
      ease: "power3.out",
    });

    const moveCardZ = gsap.quickTo(card, "z", {
      duration: 0.5,
      ease: "power3.out",
    });

    const handleRootMove = (event: PointerEvent) => {
      const normalisedX = event.clientX / window.innerWidth - 0.5;
      const normalisedY = event.clientY / window.innerHeight - 0.5;

      moveParkX(normalisedX * -18);
      moveParkY(normalisedY * -9);
    };

    const handleCardMove = (event: PointerEvent) => {
      const bounds = card.getBoundingClientRect();
      const localX = event.clientX - bounds.left;
      const localY = event.clientY - bounds.top;
      const percentageX = localX / bounds.width;
      const percentageY = localY / bounds.height;

      card.style.setProperty("--pointer-x", `${percentageX * 100}%`);
      card.style.setProperty("--pointer-y", `${percentageY * 100}%`);

      rotateCardY((percentageX - 0.5) * 4.2);
      rotateCardX((0.5 - percentageY) * 4.2);
      moveCardZ(7);
    };

    const resetCard = () => {
      rotateCardX(0);
      rotateCardY(0);
      moveCardZ(0);

      card.style.setProperty("--pointer-x", "50%");
      card.style.setProperty("--pointer-y", "50%");
    };

    const resetPark = () => {
      moveParkX(0);
      moveParkY(0);
    };

    root.addEventListener("pointermove", handleRootMove);
    root.addEventListener("pointerleave", resetPark);

    card.addEventListener("pointermove", handleCardMove);
    card.addEventListener("pointerleave", resetCard);

    return () => {
      root.removeEventListener("pointermove", handleRootMove);
      root.removeEventListener("pointerleave", resetPark);
      card.removeEventListener("pointermove", handleCardMove);
      card.removeEventListener("pointerleave", resetCard);
    };
  }, []);

  const handlePrimaryPointerMove = (
    event: ReactMouseEvent<HTMLButtonElement>,
  ) => {
    const button = primaryButtonRef.current;

    if (!button) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const supportsFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    if (reduceMotion || !supportsFinePointer) {
      return;
    }

    const bounds = button.getBoundingClientRect();
    const offsetX = event.clientX - bounds.left - bounds.width / 2;
    const offsetY = event.clientY - bounds.top - bounds.height / 2;

    gsap.to(button, {
      x: offsetX * 0.075,
      y: offsetY * 0.1,
      duration: 0.34,
      ease: "power3.out",
      overwrite: true,
    });
  };

  const resetPrimaryButton = () => {
    const button = primaryButtonRef.current;

    if (!button) {
      return;
    }

    gsap.to(button, {
      x: 0,
      y: 0,
      duration: 0.52,
      ease: "elastic.out(1, 0.45)",
      overwrite: true,
    });
  };

  const enterAsGuest = () => {
    if (isEntering || !rootRef.current) {
      return;
    }

    setIsEntering(true);
    setNotice("Preparing your EnerVerse experience...");

    gsap
      .timeline({
        onComplete: () => {
          router.push("/home");
        },
      })
      .to(".primary-access", {
        scale: 0.98,
        duration: 0.14,
      })
      .to(".entry-wash", {
        autoAlpha: 1,
        scale: 1.3,
        duration: 0.9,
        ease: "power3.inOut",
      })
      .to(
        ".gateway-layout, .feature-strip, .park-visual",
        {
          autoAlpha: 0,
          scale: 1.02,
          duration: 0.54,
          ease: "power2.in",
        },
        0.24,
      );
  };

  const showComingSoon = (method: string) => {
    setNotice(`${method} authentication will be connected in the next phase.`);
  };

  return (
    <main ref={rootRef} className="gateway-shell">
      <div className="background-grid" aria-hidden="true" />
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="entry-wash" aria-hidden="true" />

      <div className="intro-stage" aria-hidden="true">
        <div ref={introMarkRef} className="intro-mark">
          <EnerVerseLogo className="intro-logo" />
        </div>

        <p className="intro-subtitle">
          POWERING PEOPLE. PROTECTING PLANET.
        </p>

        <span className="intro-energy-flash" />
      </div>

      <div ref={parkRef} className="park-visual" aria-hidden="true">
        <CinematicPark />
      </div>

      <section className="gateway-layout">
        <div className="gateway-left">
          <div ref={finalBrandRef} className="brand-lockup">
            <EnerVerseLogo className="header-logo" showTagline />
          </div>

          <div className="gateway-content">
            <div className="concept-badge">
              <Sparkles size={15} />
              Next-generation energy ecosystem
            </div>

            <h1>
              Welcome to the
              <span> EnerVerse</span>
            </h1>

            <p className="gateway-description">
              An intelligent clean-energy ecosystem transforming human
              movement, sunlight and wind into power for resilient,
              self-sustaining communities.
            </p>

            <div className="gateway-highlights">
              <article>
                <span className="highlight-icon">
                  <Zap size={20} />
                </span>

                <div>
                  <h2>Energy from every step</h2>
                  <p>Smart pathways transform movement into usable power.</p>
                </div>
              </article>

              <article>
                <span className="highlight-icon">
                  <Building2 size={20} />
                </span>

                <div>
                  <h2>Intelligent infrastructure</h2>
                  <p>Generation, storage and monitoring work as one system.</p>
                </div>
              </article>

              <article>
                <span className="highlight-icon">
                  <Users size={20} />
                </span>

                <div>
                  <h2>Built for communities</h2>
                  <p>Clean public spaces designed for people and the planet.</p>
                </div>
              </article>
            </div>
          </div>
        </div>

        <aside ref={cardRef} className="gateway-card">
          <div className="card-glow" aria-hidden="true" />

          <div className="card-emblem">
            <Leaf size={23} strokeWidth={2.2} />
          </div>

          <p className="card-eyebrow">ENERVERSE GATEWAY</p>

          <h2>
            Enter the <span>EnerVerse</span>
          </h2>

          <p className="card-description">
            Discover the intelligent ecosystem powering the next generation of
            sustainable public infrastructure.
          </p>

          <button
            ref={primaryButtonRef}
            type="button"
            className="primary-access"
            onClick={enterAsGuest}
            onMouseMove={handlePrimaryPointerMove}
            onMouseLeave={resetPrimaryButton}
            disabled={isEntering}
          >
            <span>
              {isEntering ? "ENTERING ENERVERSE" : "EXPLORE THE ECOSYSTEM"}
            </span>

            <ArrowRight size={19} />
          </button>

          <div className="access-divider">
            <span />
            <p>or continue securely</p>
            <span />
          </div>

          <div className="access-options">
            <button
              type="button"
              className="access-option"
              onClick={() => showComingSoon("Google")}
            >
              <span className="google-mark" aria-hidden="true">
                <i className="google-blue">G</i>
              </span>
              Continue with Google
            </button>

            <button
              type="button"
              className="access-option"
              onClick={() => showComingSoon("Email")}
            >
              <Mail size={18} />
              Continue with Email
            </button>
          </div>

          <button
            type="button"
            className="command-access"
            onClick={() => showComingSoon("Command Centre")}
          >
            Operator or administrator?
            <strong> Access Command Centre</strong>
          </button>

          <div className="security-message">
            <ShieldCheck size={17} />
            <span>Secure access to the EnerVerse ecosystem</span>
          </div>

          <p className={`gateway-notice ${notice ? "is-visible" : ""}`}>
            {notice}
          </p>
        </aside>
      </section>

      <section className="feature-strip" aria-label="EnerVerse principles">
        <div className="feature-statement">
          <Leaf size={21} />

          <p>
            <strong>Purpose-powered.</strong>
            <span>Built for measurable impact.</span>
          </p>
        </div>

        <div className="strip-divider" />

        <div className="strip-item">
          <Building2 size={18} />
          Smart infrastructure
        </div>

        <div className="strip-item">
          <Zap size={18} />
          Clean-energy innovation
        </div>

        <div className="strip-item">
          <Users size={18} />
          Future-ready communities
        </div>
      </section>
    </main>
  );
}
