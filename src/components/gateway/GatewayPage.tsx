"use client";

import {
  type MouseEvent as ReactMouseEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { Browser } from "@capacitor/browser";
import { Capacitor } from "@capacitor/core";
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

import { createClient } from "@/lib/supabase/client";

import CinematicPark from "./CinematicPark";
import EmailAuthModal from "./EmailAuthModal";
import EnerVerseLogo from "./EnerVerseLogo";
import styles from "./GatewayBrandMotion.module.css";

type BrandDestination = {
  x: number;
  y: number;
  scale: number;
};

export default function GatewayPage() {
  const router = useRouter();

  const rootRef = useRef<HTMLElement>(null);
  const motionBrandRef = useRef<HTMLDivElement>(null);
  const brandTargetRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const primaryButtonRef = useRef<HTMLButtonElement>(null);
  const introCompleteRef = useRef(false);

  const [notice, setNotice] = useState("");
  const [isEntering, setIsEntering] = useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [authLoading, setAuthLoading] = useState<"google" | null>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const motionBrand = motionBrandRef.current;
    const brandTarget = brandTargetRef.current;

    if (!root || !motionBrand || !brandTarget) {
      return;
    }

    let context: gsap.Context | undefined;
    let cancelled = false;
    let animationFrame = 0;

    const calculateDestination = (): BrandDestination => {
      const targetBox = brandTarget.getBoundingClientRect();
      const naturalWidth = motionBrand.offsetWidth;

      if (naturalWidth <= 0) {
        return { x: 0, y: 0, scale: 1 };
      }

      return {
        x:
          targetBox.left +
          targetBox.width / 2 -
          window.innerWidth / 2,
        y:
          targetBox.top +
          targetBox.height / 2 -
          window.innerHeight / 2,
        scale: targetBox.width / naturalWidth,
      };
    };

    const startIntro = () => {
      if (cancelled) {
        return;
      }

      animationFrame = requestAnimationFrame(() => {
        if (cancelled) {
          return;
        }

        context = gsap.context(() => {
          const logoLeaf =
            motionBrand.querySelector<HTMLElement>(".logo-vmark");

          root.classList.add(styles.introRunning);
          root.classList.remove(styles.introSettled);
          introCompleteRef.current = false;

          /*
           * Transform + opacity only.
           * Filters were removed because animating blur on a large logo is
           * one of the main causes of dropped frames on laptop GPUs.
           */
          gsap.set(motionBrand, {
            left: "50%",
            top: "50%",
            xPercent: -50,
            yPercent: -50,
            x: 0,
            y: 0,
            scale: 0.965,
            autoAlpha: 0,
            transformOrigin: "50% 50%",
            force3D: true,
          });

          gsap.set(".gateway-content > *", {
            autoAlpha: 0,
            y: 18,
            force3D: true,
          });

          gsap.set(".gateway-card", {
            autoAlpha: 0,
            x: 42,
            scale: 0.985,
            force3D: true,
          });

          gsap.set(".park-visual", {
            autoAlpha: 0,
            x: 0,
            y: 14,
            force3D: true,
          });

          gsap.set(".feature-strip", {
            autoAlpha: 0,
            y: 12,
            force3D: true,
          });

          if (logoLeaf) {
            gsap.set(logoLeaf, {
              scale: 0.45,
              rotation: -10,
              transformOrigin: "50% 70%",
              force3D: true,
            });
          }

          const destination = calculateDestination();

          const timeline = gsap.timeline({
            defaults: {
              ease: "power3.out",
              force3D: true,
            },
            smoothChildTiming: true,
            onComplete: () => {
              introCompleteRef.current = true;
              root.classList.remove(styles.introRunning);
              root.classList.add(styles.introSettled);

              // The animated logo hands off to the normal in-flow brand target.
              // This prevents a full-screen fixed motion layer from remaining
              // above content after the intro, especially inside Android WebView.
              gsap.set(motionBrand, { autoAlpha: 0 });
            },
          });

          timeline.fromTo(
            motionBrand,
            {
              autoAlpha: 0,
              scale: 0.965,
            },
            {
              autoAlpha: 1,
              scale: 1,
              duration: 0.72,
              ease: "power2.out",
            },
          );

          if (logoLeaf) {
            timeline.to(
              logoLeaf,
              {
                scale: 1,
                rotation: 0,
                duration: 0.58,
                ease: "back.out(1.45)",
              },
              0.12,
            );
          }

          timeline
            .to(
              motionBrand,
              {
                x: destination.x,
                y: destination.y,
                scale: destination.scale,
                duration: 1.38,
                ease: "power3.inOut",
              },
              0.98,
            )
            .call(
              () => {
                /*
                 * Start park CSS animations shortly before it becomes visible,
                 * instead of running dozens of invisible animations from frame 1.
                 */
                root.classList.remove(styles.introRunning);
              },
              [],
              1.62,
            )
            .to(
              ".park-visual",
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.82,
                ease: "power2.out",
              },
              1.67,
            )
            .to(
              ".gateway-content > *",
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.58,
                stagger: 0.075,
                ease: "power2.out",
              },
              2.05,
            )
            .to(
              ".gateway-card",
              {
                autoAlpha: 1,
                x: 0,
                scale: 1,
                duration: 0.76,
                ease: "power3.out",
              },
              2.12,
            )
            .to(
              ".feature-strip",
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.52,
                ease: "power2.out",
              },
              2.43,
            );
        }, root);
      });
    };

    /*
     * Wait for fonts before measuring. This prevents a late font metric change
     * from producing a tiny alignment or size correction during the motion.
     */
    if (document.fonts?.ready) {
      document.fonts.ready.then(startIntro);
    } else {
      startIntro();
    }

    const handleResize = () => {
      if (!introCompleteRef.current) {
        return;
      }

      const destination = calculateDestination();

      gsap.killTweensOf(motionBrand);
      gsap.set(motionBrand, {
        x: destination.x,
        y: destination.y,
        scale: destination.scale,
        force3D: true,
      });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelled = true;
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", handleResize);
      context?.revert();
    };
  }, []);

  useEffect(() => {
    const card = cardRef.current;

    if (!card) {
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

    /*
     * Only the login card responds to the pointer.
     * The park image and windmill remain completely fixed.
     */
    const rotateCardX = gsap.quickTo(card, "rotationX", {
      duration: 0.45,
      ease: "power3.out",
    });

    const rotateCardY = gsap.quickTo(card, "rotationY", {
      duration: 0.45,
      ease: "power3.out",
    });

    const moveCardZ = gsap.quickTo(card, "z", {
      duration: 0.45,
      ease: "power3.out",
    });

    const handleCardMove = (event: PointerEvent) => {
      if (!introCompleteRef.current) {
        return;
      }

      const bounds = card.getBoundingClientRect();
      const localX = event.clientX - bounds.left;
      const localY = event.clientY - bounds.top;
      const percentageX = localX / bounds.width;
      const percentageY = localY / bounds.height;

      card.style.setProperty("--pointer-x", `${percentageX * 100}%`);
      card.style.setProperty("--pointer-y", `${percentageY * 100}%`);

      rotateCardY((percentageX - 0.5) * 4);
      rotateCardX((0.5 - percentageY) * 4);
      moveCardZ(6);
    };

    const resetCard = () => {
      rotateCardX(0);
      rotateCardY(0);
      moveCardZ(0);

      card.style.setProperty("--pointer-x", "50%");
      card.style.setProperty("--pointer-y", "50%");
    };

    card.addEventListener("pointermove", handleCardMove, {
      passive: true,
    });
    card.addEventListener("pointerleave", resetCard);

    return () => {
      card.removeEventListener("pointermove", handleCardMove);
      card.removeEventListener("pointerleave", resetCard);
    };
  }, []);

  const handlePrimaryPointerMove = (
    event: ReactMouseEvent<HTMLButtonElement>,
  ) => {
    const button = primaryButtonRef.current;

    if (!button || !introCompleteRef.current) {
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
      x: offsetX * 0.07,
      y: offsetY * 0.09,
      duration: 0.3,
      ease: "power3.out",
      overwrite: true,
      force3D: true,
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
      duration: 0.48,
      ease: "elastic.out(1, 0.5)",
      overwrite: true,
      force3D: true,
    });
  };

  const enterAsGuest = () => {
    if (isEntering || !rootRef.current) {
      return;
    }

    setIsEntering(true);
    setNotice("Preparing your EnerVerse experience...");

    const motionBrand = motionBrandRef.current;
    const exitTargets: Array<string | Element> = [
      ".gateway-layout",
      ".feature-strip",
      ".park-visual",
    ];

    if (motionBrand) {
      exitTargets.push(motionBrand);
    }

    gsap
      .timeline({
        onComplete: () => {
          router.push("/home");
        },
      })
      .to(".primary-access", {
        scale: 0.98,
        duration: 0.14,
        force3D: true,
      })
      .to(".entry-wash", {
        autoAlpha: 1,
        scale: 1.3,
        duration: 0.82,
        ease: "power3.inOut",
        force3D: true,
      })
      .to(
        exitTargets,
        {
          autoAlpha: 0,
          scale: 1.015,
          duration: 0.46,
          ease: "power2.in",
          force3D: true,
        },
        0.23,
      );
  };

  const handleGoogleSignIn = async () => {
    if (authLoading) {
      return;
    }

    setAuthLoading("google");
    setNotice("Opening secure Google sign-in...");

    const supabase = createClient();

    if (Capacitor.isNativePlatform()) {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: "com.enerverse.app://auth/callback",
          skipBrowserRedirect: true,
        },
      });

      if (error || !data.url) {
        setNotice(error?.message ?? "The native Google sign-in URL could not be created.");
        setAuthLoading(null);
        return;
      }

      try {
        await Browser.open({ url: data.url });
      } catch {
        setNotice("Android could not open the secure Google sign-in window.");
        setAuthLoading(null);
      }

      return;
    }

    const redirectTo = `${window.location.origin}/auth/callback?next=/home`;

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo,
      },
    });

    if (error) {
      setNotice(error.message);
      setAuthLoading(null);
    }
  };

  const showComingSoon = (method: string) => {
    setNotice(`${method} access will be connected after user login is verified.`);
  };

  return (
    <main
      ref={rootRef}
      className={`gateway-shell ${styles.gatewayRoot} ${styles.introRunning}`}
    >
      <div className="background-grid" aria-hidden="true" />
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="entry-wash" aria-hidden="true" />

      <div className={styles.motionLayer}>
        <div ref={motionBrandRef} className={styles.motionBrand}>
          <EnerVerseLogo className={styles.motionLogo} showTagline />
        </div>
      </div>

      <div className="park-visual" aria-hidden="true">
        <CinematicPark />
      </div>

      <section className="gateway-layout">
        <div className="gateway-left">
          <div
            ref={brandTargetRef}
            className={styles.brandTarget}
            aria-hidden="true"
          >
            <EnerVerseLogo className={styles.targetLogo} showTagline />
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
              onClick={handleGoogleSignIn}
              disabled={authLoading === "google"}
            >
              <span className="google-mark" aria-hidden="true">
                <i className="google-blue">G</i>
              </span>
              {authLoading === "google"
                ? "Opening Google..."
                : "Continue with Google"}
            </button>

            <button
              type="button"
              className="access-option"
              onClick={() => setIsEmailModalOpen(true)}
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
      <EmailAuthModal
        open={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
      />
    </main>
  );
}
