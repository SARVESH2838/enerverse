import type { Metadata } from "next";
import type { ReactNode } from "react";

import NativeAuthBridge from "@/components/mobile/NativeAuthBridge";

import "./globals.css";

export const metadata: Metadata = {
  title: "EnerVerse | Intelligent Clean-Energy Ecosystem",
  description:
    "EnerVerse transforms footsteps, sunlight and wind into clean power for resilient, self-sustaining public spaces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <NativeAuthBridge />
        {children}
      </body>
    </html>
  );
}
