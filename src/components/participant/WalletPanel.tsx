"use client";

import { ArrowDownLeft, ArrowUpRight, Coins, Footprints, ShieldCheck, WalletCards } from "lucide-react";

import { useDemoState } from "./use-demo-state";
import styles from "./participant-panels.module.css";

type WalletPanelProps = {
  userId: string;
};

export default function WalletPanel({ userId }: WalletPanelProps) {
  const [state] = useDemoState(userId);

  return (
    <div className={styles.panelStack}>
      <section className={styles.walletHero}>
        <div>
          <p>ENERPOINT WALLET</p>
          <h2>{state.points} <span>EP</span></h2>
          <small>Demo balance · scoped to this signed-in account on this device</small>
        </div>
        <span className={styles.bigIcon}><WalletCards size={30} aria-hidden="true" /></span>
      </section>

      <section className={styles.miniGrid}>
        <article><Footprints size={20} /><div><small>Lifetime Green Steps</small><strong>{state.lifetimeGreenSteps.toLocaleString()}</strong></div></article>
        <article><Coins size={20} /><div><small>Current balance</small><strong>{state.points} EP</strong></div></article>
        <article><ShieldCheck size={20} /><div><small>Verified walks</small><strong>{state.greenWalks}</strong></div></article>
      </section>

      <section className={styles.whiteCard}>
        <div className={styles.cardHeading}>
          <div><p>LEDGER</p><h3>Recent EnerPoint activity</h3></div>
          <span>Prototype wallet</span>
        </div>
        <div className={styles.transactionList}>
          {state.transactions.length ? state.transactions.map((item) => (
            <article key={item.id}>
              <span className={item.kind === "earn" ? styles.earnIcon : styles.redeemIcon}>
                {item.kind === "earn" ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
              </span>
              <div><strong>{item.label}</strong><small>{item.detail} · {item.createdAt}</small></div>
              <b className={item.points >= 0 ? styles.positive : styles.negative}>
                {item.points >= 0 ? "+" : ""}{item.points} EP
              </b>
            </article>
          )) : <p className={styles.empty}>Your EnerPoint activity will appear here.</p>}
        </div>
      </section>
    </div>
  );
}
