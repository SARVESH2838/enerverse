import type { Metadata } from "next";

import ParticipantShell from "@/components/participant/ParticipantShell";
import WalletPanel from "@/components/participant/WalletPanel";
import pageStyles from "@/components/participant/participant-page.module.css";
import { requireParticipantSession } from "@/lib/auth/participant-session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "EnerPoint Wallet | EnerVerse",
  description: "Review EnerPoint balance and Green Walk participation activity.",
};

export default async function WalletPage() {
  const session = await requireParticipantSession();

  return (
    <ParticipantShell session={session} active="wallet">
      <section className={pageStyles.hero}>
        <div className={pageStyles.heroGrid}>
          <div>
            <p className={pageStyles.eyebrow}>PARTICIPATION VALUE</p>
            <h1>Your effort.<span>Your EnerPoints.</span></h1>
            <p className={pageStyles.heroDescription}>
              The wallet records participation rewards separately from physical energy measurements. EnerPoints are an engagement policy, not a disguised watt-hour calculation.
            </p>
          </div>
          <aside className={pageStyles.heroSide}><strong>Prototype wallet</strong><small>Phase 1 stores demo activity on this device. Supabase persistence arrives only after the participant UX and native sensor bridge are stable.</small></aside>
        </div>
      </section>
      <section className={pageStyles.pageSection}><WalletPanel userId={session.userId} /></section>
    </ParticipantShell>
  );
}
