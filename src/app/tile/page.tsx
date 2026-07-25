import type { Metadata } from "next";
import { redirect } from "next/navigation";

import TileExperience from "@/components/tile/TileExperience";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Smart Tile System | EnerVerse",
  description:
    "Explore the EnerVerse smart tile through a scroll-driven assembly experience and prototype step-energy simulator.",
};

type MetadataRecord = Record<string, unknown>;

function readMetadataString(
  metadata: MetadataRecord | undefined,
  keys: string[],
): string | null {
  if (!metadata) {
    return null;
  }

  for (const key of keys) {
    const value = metadata[key];

    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  return null;
}

export default async function TilePage() {
  const supabase = await createClient();

  const { data: claimData, error: claimError } =
    await supabase.auth.getClaims();

  if (claimError || !claimData?.claims?.sub) {
    redirect("/");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const metadata = user?.user_metadata as MetadataRecord | undefined;

  const displayName =
    readMetadataString(metadata, ["full_name", "name", "preferred_username"]) ??
    user?.email?.split("@")[0] ??
    "Explorer";

  const firstName = displayName.split(/\s+/)[0] || "Explorer";

  return <TileExperience firstName={firstName} />;
}
