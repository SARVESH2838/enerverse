import type { Metadata } from "next";

import ParticipantShell from "@/components/participant/ParticipantShell";
import ProfilePanel from "@/components/participant/ProfilePanel";
import pageStyles from "@/components/participant/participant-page.module.css";
import { requireParticipantSession } from "@/lib/auth/participant-session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Participant Profile | EnerVerse",
  description: "Review Green Walk milestones, participant identity and upcoming native verification permissions.",
};

export default async function ProfilePage() {
  const session = await requireParticipantSession();

  return (
    <ParticipantShell session={session} active="profile">
      <section className={pageStyles.hero}>
        <div className={pageStyles.heroGrid}>
          <div>
            <p className={pageStyles.eyebrow}>PARTICIPANT PROFILE</p>
            <h1>{session.firstName}'s Green Walk.<span>Progress with a purpose.</span></h1>
            <p className={pageStyles.heroDescription}>
              Your profile keeps walking progress, participation streaks and achievements together while the energy-management experience remains reserved for park operators.
            </p>
          </div>
          <aside className={pageStyles.heroSide}><strong>{session.email}</strong><small>Signed in securely through the existing EnerVerse authentication flow · role: {session.role}.</small></aside>
        </div>
      </section>
      <section className={pageStyles.pageSection}><ProfilePanel userId={session.userId} /></section>
    </ParticipantShell>
  );
}
