"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Building2, FlaskConical, Settings2, Wind } from "lucide-react";

export type SectionNavIcon = "home" | "wind" | "settings" | "flask";

export type SectionNavItem = {
  id: string;
  label: string;
  href: string;
  icon?: SectionNavIcon;
};

const iconMap = {
  home: Building2,
  wind: Wind,
  settings: Settings2,
  flask: FlaskConical,
} satisfies Record<SectionNavIcon, typeof Building2>;

type SectionNavProps = {
  items: SectionNavItem[];
  className: string;
  activeClassName: string;
  ariaLabel: string;
};

export default function SectionNav({
  items,
  className,
  activeClassName,
  ariaLabel,
}: SectionNavProps) {
  const sectionItems = useMemo(
    () => items.filter((item) => item.href.startsWith("#")),
    [items],
  );

  const [activeId, setActiveId] = useState(sectionItems[0]?.id ?? "");

  useEffect(() => {
    if (sectionItems.length === 0) {
      return;
    }

    const sections = sectionItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));

    const syncFromHash = () => {
      const hashId = window.location.hash.replace(/^#/, "");
      if (sectionItems.some((item) => item.id === hashId)) {
        setActiveId(hashId);
      }
    };

    syncFromHash();

    if (!("IntersectionObserver" in window) || sections.length === 0) {
      window.addEventListener("hashchange", syncFromHash);
      return () => window.removeEventListener("hashchange", syncFromHash);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top - window.innerHeight * 0.28) -
              Math.abs(b.boundingClientRect.top - window.innerHeight * 0.28),
          );

        if (visible[0]?.target instanceof HTMLElement) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-18% 0px -66% 0px",
        threshold: [0, 0.01, 0.2],
      },
    );

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("hashchange", syncFromHash);

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [sectionItems]);

  return (
    <nav className={className} aria-label={ariaLabel}>
      {items.map((item) => {
        const isSection = item.href.startsWith("#");
        const isActive = isSection && activeId === item.id;
        const classNames = isActive ? activeClassName : undefined;
        const Icon = item.icon ? iconMap[item.icon] : null;
        const content = (
          <>
            {Icon ? <Icon size={18} aria-hidden="true" /> : null}
            <span>{item.label}</span>
          </>
        );

        if (isSection) {
          return (
            <a
              key={item.id}
              href={item.href}
              className={classNames}
              aria-current={isActive ? "location" : undefined}
              onClick={() => setActiveId(item.id)}
            >
              {content}
            </a>
          );
        }

        return (
          <Link key={item.id} href={item.href} className={classNames}>
            {content}
          </Link>
        );
      })}
    </nav>
  );
}
