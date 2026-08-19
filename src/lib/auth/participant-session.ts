import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

import { resolveEnerVerseRole, type EnerVerseRole } from "./roles";

type MetadataRecord = Record<string, unknown>;

function readMetadataString(
  metadata: MetadataRecord | undefined,
  keys: string[],
): string | null {
  if (!metadata) return null;

  for (const key of keys) {
    const value = metadata[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }

  return null;
}

export type ParticipantSession = {
  userId: string;
  email: string;
  displayName: string;
  firstName: string;
  avatarUrl: string | null;
  userInitial: string;
  role: EnerVerseRole;
};

export async function requireParticipantSession(): Promise<ParticipantSession> {
  const supabase = await createClient();
  const { data: claimData, error: claimError } = await supabase.auth.getClaims();

  if (claimError || !claimData?.claims?.sub) {
    redirect("/");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/");
  }

  const metadata = user.user_metadata as MetadataRecord | undefined;
  const email = user.email ?? "Authenticated EnerVerse participant";
  const displayName =
    readMetadataString(metadata, ["full_name", "name", "preferred_username"]) ??
    email.split("@")[0] ??
    "Participant";
  const firstName = displayName.split(/\s+/)[0] || "Participant";
  const avatarUrl = readMetadataString(metadata, ["avatar_url", "picture"]);
  const role = resolveEnerVerseRole(user);

  if (role === "operator") {
    redirect("/home");
  }

  return {
    userId: user.id,
    email,
    displayName,
    firstName,
    avatarUrl,
    userInitial: firstName.charAt(0).toUpperCase() || "E",
    role,
  };
}
