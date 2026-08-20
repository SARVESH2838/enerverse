"use client";

import { useState } from "react";
import { BookOpen, CheckCircle2, Coins, Gift, GraduationCap, Leaf, Sparkles, Trophy } from "lucide-react";

import { saveDemoState } from "./demo-state";
import { useDemoState } from "./use-demo-state";
import styles from "./participant-panels.module.css";

const rewards = [
  { id: "stem", category: "LEARN", title: "STEM workshop pass", description: "A learning-session reward for participating education partners.", cost: 20, Icon: GraduationCap, tag: "PARTNERSHIP REWARD" },
  { id: "science", category: "EXPLORE", title: "Science-centre experience", description: "Redeemable when a participating public science institution makes slots available.", cost: 35, Icon: Sparkles, tag: "PARTNER AVAILABILITY" },
  { id: "book", category: "LEARN", title: "Children's learning kit", description: "Books, activity material or STEM kits supported by program partners.", cost: 25, Icon: BookOpen, tag: "FAMILY REWARD" },
  { id: "sport", category: "PLAY", title: "Community recreation pass", description: "A park, sports or recreation benefit supplied by participating local partners.", cost: 30, Icon: Trophy, tag: "COMMUNITY REWARD" },
  { id: "eco", category: "COMMUNITY", title: "Eco Explorer experience", description: "Nature, sustainability or civic-learning activities for verified participants.", cost: 15, Icon: Leaf, tag: "GREEN PARTICIPATION" },
  { id: "space", category: "EXPLORE", title: "Space & science learning visit", description: "A future government/institution partnership concept. Access depends entirely on official permission and availability.", cost: 50, Icon: Gift, tag: "CONCEPT PARTNERSHIP" },
];

type RewardCatalogProps = {
  userId: string;
};

export default function RewardCatalog({ userId }: RewardCatalogProps) {
  const [state, setState] = useDemoState(userId);
  const [message, setMessage] = useState<string | null>(null);

  const redeem = (reward: (typeof rewards)[number]) => {
    if (state.points < reward.cost) {
      setMessage(`You need ${reward.cost - state.points} more EP for ${reward.title}.`);
      return;
    }

    const next = {
      ...state,
      points: state.points - reward.cost,
      transactions: [
        {
          id: `redeem-${reward.id}-${Date.now()}`,
          label: reward.title,
          detail: "Demo reward redemption",
          points: -reward.cost,
          kind: "redeem" as const,
          createdAt: "Just now",
        },
        ...state.transactions,
      ].slice(0, 12),
    };

    setState(next);
    saveDemoState(userId, next);
    setMessage(`${reward.title} reserved in demo mode.`);
  };

  return (
    <div className={styles.panelStack}>
      <section className={styles.rewardBalance}>
        <div><Coins size={23} /><span>Available balance</span></div>
        <strong>{state.points} EP</strong>
      </section>

      {message ? <div className={styles.message}><CheckCircle2 size={17} />{message}</div> : null}

      <section className={styles.rewardGrid}>
        {rewards.map((reward) => {
          const Icon = reward.Icon;
          const affordable = state.points >= reward.cost;
          return (
            <article key={reward.id} className={styles.rewardCard}>
              <div className={styles.rewardTop}>
                <span><Icon size={23} /></span>
                <small>{reward.category}</small>
              </div>
              <h3>{reward.title}</h3>
              <p>{reward.description}</p>
              <div className={styles.rewardTag}>{reward.tag}</div>
              <div className={styles.rewardFooter}>
                <strong>{reward.cost} EP</strong>
                <button type="button" disabled={!affordable} onClick={() => redeem(reward)}>
                  {affordable ? "Redeem demo" : "Earn more EP"}
                </button>
              </div>
            </article>
          );
        })}
      </section>

      <section className={styles.partnerNote}>
        <Sparkles size={20} />
        <div><strong>Government and institution rewards are partnership concepts.</strong><span>EnerVerse must never promise access to ISRO, museums, public facilities or any other institution unless that partner has explicitly approved the benefit.</span></div>
      </section>
    </div>
  );
}
