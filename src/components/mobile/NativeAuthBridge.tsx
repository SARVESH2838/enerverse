"use client";

import { useEffect } from "react";
import { App } from "@capacitor/app";
import { Browser } from "@capacitor/browser";
import { Capacitor } from "@capacitor/core";

import { createClient } from "@/lib/supabase/client";

const MOBILE_CALLBACK_PREFIX = "com.enerverse.app://auth/callback";

export default function NativeAuthBridge() {
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) {
      return;
    }

    let disposed = false;
    let handle: Awaited<ReturnType<typeof App.addListener>> | null = null;

    const register = async () => {
      handle = await App.addListener("appUrlOpen", async ({ url }) => {
        if (disposed || !url.startsWith(MOBILE_CALLBACK_PREFIX)) {
          return;
        }

        const callbackUrl = new URL(url);
        const providerError =
          callbackUrl.searchParams.get("error_description") ??
          callbackUrl.searchParams.get("error");
        const code = callbackUrl.searchParams.get("code");

        try {
          await Browser.close();
        } catch {
          // Browser may already be closed by Android after the deep link opens.
        }

        if (providerError) {
          window.location.assign("/auth/error?reason=provider_error");
          return;
        }

        if (!code) {
          window.location.assign("/auth/error?reason=missing_code");
          return;
        }

        const supabase = createClient();
        const { error } = await supabase.auth.exchangeCodeForSession(code);

        if (error) {
          console.error("Native Supabase PKCE exchange failed:", {
            message: error.message,
            code: error.code,
            status: error.status,
          });
          window.location.assign("/auth/error?reason=code_exchange_failed");
          return;
        }

        // Preserve the existing server-side role resolution on /home.
        window.location.assign("/home");
      });
    };

    void register();

    return () => {
      disposed = true;
      void handle?.remove();
    };
  }, []);

  return null;
}
