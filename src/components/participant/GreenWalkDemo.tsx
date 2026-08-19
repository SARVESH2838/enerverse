"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Bluetooth,
  CheckCircle2,
  CircleStop,
  Coins,
  Footprints,
  MapPin,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  TimerReset,
} from "lucide-react";

import {
  defaultDemoState,
  loadDemoState,
  resetDemoState,
  saveDemoState,
  type GreenWalkDemoState,
} from "./demo-state";
import styles from "./GreenWalkDemo.module.css";

const DAILY_GOAL = 5000;
const STEP_BATCH = 25;
const TICK_MS = 420;

function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${secs}`;
}

type GreenWalkDemoProps = {
  userId: string;
};

export default function GreenWalkDemo({ userId }: GreenWalkDemoProps) {
  const [state, setState] = useState<GreenWalkDemoState>(defaultDemoState);
  const [hydrated, setHydrated] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    setState(loadDemoState(userId));
    setHydrated(true);
  }, [userId]);

  useEffect(() => {
    if (hydrated) saveDemoState(userId, state);
  }, [hydrated, state, userId]);

  useEffect(() => {
    if (!active) return;

    const timer = window.setInterval(() => {
      setState((current) => {
        const nextVerified = current.verifiedSteps + STEP_BATCH;
        const previousPointSteps = Math.floor(current.verifiedSteps / 100);
        const nextPointSteps = Math.floor(nextVerified / 100);
        const pointDelta = Math.max(0, nextPointSteps - previousPointSteps);

        const next: GreenWalkDemoState = {
          ...current,
          verifiedSteps: nextVerified,
          totalPhoneSteps: current.totalPhoneSteps + STEP_BATCH,
          lifetimeGreenSteps: current.lifetimeGreenSteps + STEP_BATCH,
          points: current.points + pointDelta,
          activeSeconds: current.activeSeconds + 1,
        };

        if (pointDelta > 0) {
          next.transactions = [
            {
              id: `walk-${Date.now()}`,
              label: "Verified Green Steps",
              detail: `${nextPointSteps * 100} session steps reached`,
              points: pointDelta,
              kind: "earn" as const,
              createdAt: "Just now",
            },
            ...current.transactions,
          ].slice(0, 12);
        }

        return next;
      });
    }, TICK_MS);

    return () => window.clearInterval(timer);
  }, [active]);

  const goalProgress = Math.min(100, (state.verifiedSteps / DAILY_GOAL) * 100);
  const nextMilestone = useMemo(() => {
    const milestones = [1000, 2500, 5000, 7500, 10000];
    return milestones.find((milestone) => milestone > state.verifiedSteps) ?? 10000;
  }, [state.verifiedSteps]);

  const stopWalk = () => {
    setActive(false);
    setState((current) => ({
      ...current,
      greenWalks: current.verifiedSteps > 0 ? current.greenWalks + 1 : current.greenWalks,
    }));
  };

  const handleReset = () => {
    setActive(false);
    setState(resetDemoState(userId));
  };

  return (
    <div className={styles.experience}>
      <div className={styles.demoNotice}>
        <Sparkles size={17} aria-hidden="true" />
        <div>
          <strong>WEB DEMO VERIFICATION</strong>
          <span>
            This interaction demonstrates the Green Walk logic. Android will replace the demo clock with real step, geofence, activity and Smart Path signals.
          </span>
        </div>
      </div>

      <section className={styles.statusGrid} aria-label="Green Walk verification state">
        <article>
          <span className={styles.statusIcon}><MapPin size={20} aria-hidden="true" /></span>
          <div><small>SMART PARK</small><strong>Verified zone</strong></div>
          <CheckCircle2 className={styles.ok} size={19} aria-label="Verified" />
        </article>
        <article>
          <span className={styles.statusIcon}><Bluetooth size={20} aria-hidden="true" /></span>
          <div><small>SMART PATH</small><strong>Demo linked</strong></div>
          <CheckCircle2 className={styles.ok} size={19} aria-label="Connected" />
        </article>
        <article>
          <span className={styles.statusIcon}><Activity size={20} aria-hidden="true" /></span>
          <div><small>ACTIVITY</small><strong>{active ? "Walking" : "Ready"}</strong></div>
          <span className={`${styles.liveDot} ${active ? styles.live : ""}`} aria-hidden="true" />
        </article>
      </section>

      <section className={`${styles.walkCard} ${active ? styles.walkActive : ""}`}>
        <div className={styles.walkCardTop}>
          <div>
            <p>VERIFIED GREEN WALK</p>
            <h2>{active ? "Your Smart Path session is active." : "Ready when you are."}</h2>
          </div>
          <span className={styles.sessionBadge}>
            <ShieldCheck size={15} aria-hidden="true" />
            {active ? "ELIGIBLE" : "READY"}
          </span>
        </div>

        <div className={styles.primaryMetric}>
          <Footprints size={28} aria-hidden="true" />
          <div>
            <strong>{state.verifiedSteps.toLocaleString()}</strong>
            <span>Verified Green Steps</span>
          </div>
        </div>

        <div className={styles.metricStrip}>
          <div>
            <Coins size={18} aria-hidden="true" />
            <span><strong>{state.points}</strong> EnerPoints</span>
          </div>
          <div>
            <TimerReset size={18} aria-hidden="true" />
            <span><strong>{formatDuration(state.activeSeconds)}</strong> session</span>
          </div>
          <div>
            <Footprints size={18} aria-hidden="true" />
            <span><strong>{state.totalPhoneSteps.toLocaleString()}</strong> phone steps</span>
          </div>
        </div>

        <div className={styles.progressBlock}>
          <div className={styles.progressLabel}>
            <span>Daily Green Step goal</span>
            <strong>{Math.round(goalProgress)}%</strong>
          </div>
          <div className={styles.progressTrack} aria-label={`${Math.round(goalProgress)} percent of daily goal`}>
            <span style={{ width: `${goalProgress}%` }} />
          </div>
          <small>Next milestone: {nextMilestone.toLocaleString()} verified steps</small>
        </div>

        <div className={styles.controls}>
          {!active ? (
            <button className={styles.startButton} type="button" onClick={() => setActive(true)}>
              <Play size={19} fill="currentColor" aria-hidden="true" />
              Start demo Green Walk
            </button>
          ) : (
            <button className={styles.stopButton} type="button" onClick={stopWalk}>
              <CircleStop size={19} aria-hidden="true" />
              End Green Walk
            </button>
          )}
          <button className={styles.resetButton} type="button" onClick={handleReset}>
            <RotateCcw size={17} aria-hidden="true" />
            Reset demo
          </button>
        </div>
      </section>

      <section className={styles.journeyCard}>
        <div className={styles.sectionHeading}>
          <div>
            <p>WALK THE PARK</p>
            <h3>Every verified milestone moves your journey forward.</h3>
          </div>
          <span>100 Green Steps = 1 EP · demo policy</span>
        </div>

        <div className={styles.journeyTrack}>
          {[1000, 2500, 5000, 7500, 10000].map((milestone) => {
            const reached = state.verifiedSteps >= milestone;
            return (
              <div key={milestone} className={reached ? styles.reached : undefined}>
                <span>{reached ? <CheckCircle2 size={18} aria-hidden="true" /> : <Footprints size={17} aria-hidden="true" />}</span>
                <strong>{milestone >= 1000 ? `${milestone / 1000}K` : milestone}</strong>
                <small>steps</small>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
