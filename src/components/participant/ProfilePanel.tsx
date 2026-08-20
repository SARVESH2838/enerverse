"use client";

import { Award, Flame, Footprints, Leaf, ShieldCheck, Trophy } from "lucide-react";

import { useDemoState } from "./use-demo-state";
import styles from "./participant-panels.module.css";

type ProfilePanelProps = {
  userId: string;
};

export default function ProfilePanel({ userId }: ProfilePanelProps) {
  const [state] = useDemoState(userId);
  const achievements = [
    { title: "First Green Walk", detail: "Started verified Smart Path participation", Icon: Leaf },
    { title: "10K Green Steps", detail: "Crossed 10,000 lifetime demo Green Steps", Icon: Footprints },
    { title: "Participation streak", detail: `${state.streak}-day current demo streak`, Icon: Flame },
  ];

  return (
    <div className={styles.panelStack}>
      <section className={styles.profileStats}>
        <article><Footprints size={22} /><span>Lifetime Green Steps</span><strong>{state.lifetimeGreenSteps.toLocaleString()}</strong></article>
        <article><ShieldCheck size={22} /><span>Green Walks</span><strong>{state.greenWalks}</strong></article>
        <article><Flame size={22} /><span>Current streak</span><strong>{state.streak} days</strong></article>
      </section>

      <section className={styles.whiteCard}>
        <div className={styles.cardHeading}><div><p>ACHIEVEMENTS</p><h3>Your Green Walk milestones</h3></div><Award size={22} /></div>
        <div className={styles.achievementList}>
          {achievements.map(({ title, detail, Icon }) => (
            <article key={title}><span><Icon size={20} /></span><div><strong>{title}</strong><small>{detail}</small></div><Trophy size={17} /></article>
          ))}
        </div>
      </section>

      <section className={styles.permissionCard}>
        <div><ShieldCheck size={22} /><strong>Android verification permissions</strong></div>
        <p>The APK phase will request only the permissions needed for step recording, walking recognition, park geofence and Smart Path proximity. The current web build does not claim those native signals are connected.</p>
      </section>
    </div>
  );
}
