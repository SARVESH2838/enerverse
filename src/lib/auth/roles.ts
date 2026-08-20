export type EnerVerseRole = "participant" | "operator";

type AuthUserLike = {
  email?: string | null;
  app_metadata?: Record<string, unknown> | null;
};

function configuredOperatorEmails(): Set<string> {
  const raw = process.env.ENERVERSE_OPERATOR_EMAILS ?? "";

  return new Set(
    raw
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean),
  );
}

/**
 * Resolve authorization separately from authentication.
 *
 * Priority:
 * 1. Trusted Supabase app_metadata role, when an administrator sets one.
 * 2. Server-only ENERVERSE_OPERATOR_EMAILS allowlist for the prototype.
 * 3. Participant by default in production.
 *
 * Development preserves the pre-role EnerVerse behaviour only when no
 * operator allowlist has been configured yet, preventing an accidental
 * lock-out while the migration is being applied locally.
 */
export function resolveEnerVerseRole(user: AuthUserLike | null): EnerVerseRole {
  const metadataRole = user?.app_metadata?.role;

  if (metadataRole === "operator" || metadataRole === "participant") {
    return metadataRole;
  }

  const operatorEmails = configuredOperatorEmails();
  const normalizedEmail = user?.email?.trim().toLowerCase() ?? "";

  if (operatorEmails.size > 0) {
    return normalizedEmail && operatorEmails.has(normalizedEmail)
      ? "operator"
      : "participant";
  }

  // Migration-safe local fallback. Production fails closed to participant.
  return process.env.NODE_ENV === "production" ? "participant" : "operator";
}
