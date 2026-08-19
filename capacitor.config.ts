import type { CapacitorConfig } from "@capacitor/cli";

const hostedAppUrl =
  process.env.ENERVERSE_MOBILE_SERVER_URL?.trim() ||
  "https://enerverse-eight.vercel.app";

const config: CapacitorConfig = {
  appId: "com.enerverse.app",
  appName: "EnerVerse",
  webDir: "www",
  server: {
    // Prototype delivery mode: the native shell loads the deployed Next.js app.
    // After the hackathon, replace this with a locally bundled mobile frontend/API split.
    url: hostedAppUrl,
  },
};

export default config;
