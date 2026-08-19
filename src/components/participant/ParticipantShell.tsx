import Link from "next/link";
import {
  Footprints,
  Gift,
  LayoutDashboard,
  Leaf,
  LogOut,
  UserRound,
  WalletCards,
} from "lucide-react";

import { signOut } from "@/app/home/actions";
import EnerVerseLogo from "@/components/gateway/EnerVerseLogo";
import type { ParticipantSession } from "@/lib/auth/participant-session";

import styles from "./ParticipantShell.module.css";

export type ParticipantSection = "walk" | "wallet" | "rewards" | "profile";

type ParticipantShellProps = {
  session: ParticipantSession;
  active: ParticipantSection;
  children: React.ReactNode;
};

const navItems = [
  { id: "walk" as const, label: "Walk", href: "/walk", Icon: Footprints },
  { id: "wallet" as const, label: "Wallet", href: "/wallet", Icon: WalletCards },
  { id: "rewards" as const, label: "Rewards", href: "/rewards", Icon: Gift },
  { id: "profile" as const, label: "Profile", href: "/profile", Icon: UserRound },
];

export default function ParticipantShell({
  session,
  active,
  children,
}: ParticipantShellProps) {
  return (
    <div className={styles.shell}>
      <div className={styles.ambientOne} aria-hidden="true" />
      <div className={styles.ambientTwo} aria-hidden="true" />

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/walk" className={styles.brandLink} aria-label="EnerVerse Green Walk">
            <EnerVerseLogo className={styles.brand} />
          </Link>

          <nav className={styles.desktopNav} aria-label="Participant navigation">
            {navItems.map(({ id, label, href, Icon }) => (
              <Link
                key={id}
                href={href}
                className={active === id ? styles.activeNav : undefined}
              >
                <Icon size={17} aria-hidden="true" />
                {label}
              </Link>
            ))}
          </nav>

          <div className={styles.userArea}>
            {session.role === "operator" ? (
              <Link className={styles.operatorLink} href="/home">
                <LayoutDashboard size={16} aria-hidden="true" />
                Operator
              </Link>
            ) : null}

            <div className={styles.identity}>
              {session.avatarUrl ? (
                <img
                  src={session.avatarUrl}
                  alt=""
                  referrerPolicy="no-referrer"
                  className={styles.avatar}
                />
              ) : (
                <span className={styles.avatarFallback}>{session.userInitial}</span>
              )}
              <div>
                <strong>{session.firstName}</strong>
                <span>Participant</span>
              </div>
            </div>

            <form action={signOut}>
              <button className={styles.signOut} type="submit" aria-label="Sign out">
                <LogOut size={17} aria-hidden="true" />
                <span>Sign out</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <div>
          <Leaf size={18} aria-hidden="true" />
          <span>EnerVerse Green Walk · Verified participation for smarter public spaces.</span>
        </div>
        <small>Current web build uses clearly labelled demo verification until Android sensors are connected.</small>
      </footer>

      <nav className={styles.mobileNav} aria-label="Participant mobile navigation">
        {navItems.map(({ id, label, href, Icon }) => (
          <Link
            key={id}
            href={href}
            className={active === id ? styles.activeMobileNav : undefined}
            aria-current={active === id ? "page" : undefined}
          >
            <Icon size={20} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
