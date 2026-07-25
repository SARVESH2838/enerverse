import { NextResponse, type NextRequest } from "next/server";

import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const providerError =
    request.nextUrl.searchParams.get("error_description") ??
    request.nextUrl.searchParams.get("error");

  const requestedNext =
    request.nextUrl.searchParams.get("next") ?? "/home";

  const next =
    requestedNext.startsWith("/") && !requestedNext.startsWith("//")
      ? requestedNext
      : "/home";

  if (providerError) {
    console.error("Supabase authentication provider error:", providerError);

    return NextResponse.redirect(
      new URL("/auth/error?reason=provider_error", request.url),
      {
        headers: {
          "Cache-Control": "private, no-store",
        },
      },
    );
  }

  if (!code) {
    return NextResponse.redirect(
      new URL("/auth/error?reason=missing_code", request.url),
      {
        headers: {
          "Cache-Control": "private, no-store",
        },
      },
    );
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    console.error("Supabase PKCE exchange failed:", {
      message: error.message,
      code: error.code,
      status: error.status,
    });

    return NextResponse.redirect(
      new URL("/auth/error?reason=code_exchange_failed", request.url),
      {
        headers: {
          "Cache-Control": "private, no-store",
        },
      },
    );
  }

  return NextResponse.redirect(new URL(next, request.url), {
    headers: {
      "Cache-Control": "private, no-store",
    },
  });
}
