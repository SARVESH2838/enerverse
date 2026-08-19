import type { Metadata } from "next";

import ParticipantShell from "@/components/participant/ParticipantShell";
import RewardCatalog from "@/components/participant/RewardCatalog";
import pageStyles from "@/components/participant/participant-page.module.css";
import { requireParticipantSession } from "@/lib/auth/participant-session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Rewards | EnerVerse",
  description: "Explore useful learning, family and community reward concepts powered by EnerPoints.",
};

export default async function RewardsPage() {
  const session = await requireParticipantSession();

  return (
    <ParticipantShell session={session} active="rewards">
      <section className={pageStyles.hero}>
        <div className={pageStyles.heroGrid}>
          <div>
            <p className={pageStyles.eyebrow}>ENERPOINT REWARDS</p>
            <h1>Earn for participation.<span>Redeem for something useful.</span></h1>
            <p className={pageStyles.heroDescription}>
              EnerVerse prioritizes learning, family, recreation and community experiences over throwaway coupons. Government and institutional experiences appear only as partnership concepts until formally approved.
            </p>
          </div>
          <aside className={pageStyles.heroSide}><strong>Reward philosophy</strong><small>Walk for health. Participate in renewable infrastructure. Use the resulting points for experiences that can benefit people, children and the wider community.</small></aside>
        </div>
      </section>
      <section className={pageStyles.pageSection}><RewardCatalog userId={session.userId} /></section>
    </ParticipantShell>
  );
}
