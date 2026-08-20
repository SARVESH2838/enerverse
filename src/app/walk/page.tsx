import type { Metadata } from "next";

import NativeSmartParkVerifier from "@/components/mobile/NativeSmartParkVerifier";
import GreenWalkDemo from "@/components/participant/GreenWalkDemo";
import ParticipantShell from "@/components/participant/ParticipantShell";
import pageStyles from "@/components/participant/participant-page.module.css";
import { requireParticipantSession } from "@/lib/auth/participant-session";
import { getSmartParkConfig } from "@/lib/mobile/smart-park-config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Green Walk | EnerVerse",
  description: "Track verified Smart Path participation and earn EnerPoints inside the EnerVerse participant experience.",
};

export default async function WalkPage() {
  const session = await requireParticipantSession();
  const smartParkConfig = getSmartParkConfig();

  return (
    <ParticipantShell session={session} active="walk">
      <section className={pageStyles.hero}>
        <div className={pageStyles.heroGrid}>
          <div>
            <p className={pageStyles.eyebrow}>ENERVERSE PARTICIPANT / GREEN WALK</p>
            <h1>Walk the park.<span>Make every green step count.</span></h1>
            <p className={pageStyles.heroDescription}>
              Green Walk is designed to reward walking only when a participant is inside an approved EnerVerse Smart Park and verified near the energy-generating Smart Path.
            </p>
          </div>
          <aside className={pageStyles.heroSide}>
            <strong>Welcome, {session.firstName}.</strong>
            <small>Your operator dashboards stay out of the way here. This side of EnerVerse is built for walking, participation, EnerPoints and useful rewards.</small>
          </aside>
        </div>
      </section>

      <section className={pageStyles.pageSection}>
        <GreenWalkDemo userId={session.userId} />
        <NativeSmartParkVerifier config={smartParkConfig} />
      </section>
    </ParticipantShell>
  );
}
