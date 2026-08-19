export const DEMO_STORAGE_KEY = "enerverse-green-walk-demo-v1";
export const DEMO_EVENT = "enerverse-green-walk-demo-update";

export type DemoTransaction = {
  id: string;
  label: string;
  detail: string;
  points: number;
  kind: "earn" | "redeem";
  createdAt: string;
};

export type GreenWalkDemoState = {
  verifiedSteps: number;
  totalPhoneSteps: number;
  lifetimeGreenSteps: number;
  points: number;
  streak: number;
  greenWalks: number;
  activeSeconds: number;
  transactions: DemoTransaction[];
};

export const defaultDemoState: GreenWalkDemoState = {
  verifiedSteps: 0,
  totalPhoneSteps: 4280,
  lifetimeGreenSteps: 12460,
  points: 42,
  streak: 3,
  greenWalks: 8,
  activeSeconds: 0,
  transactions: [
    {
      id: "welcome",
      label: "Green Walk welcome",
      detail: "Prototype participant credit",
      points: 25,
      kind: "earn",
      createdAt: "Today",
    },
    {
      id: "streak",
      label: "3-day participation streak",
      detail: "Demo streak bonus",
      points: 15,
      kind: "earn",
      createdAt: "Today",
    },
    {
      id: "walk-previous",
      label: "Verified Green Walk",
      detail: "Previous demo session",
      points: 2,
      kind: "earn",
      createdAt: "Yesterday",
    },
  ],
};

function isDemoState(value: unknown): value is GreenWalkDemoState {
  if (!value || typeof value !== "object") return false;
  const state = value as Partial<GreenWalkDemoState>;
  return (
    typeof state.verifiedSteps === "number" &&
    typeof state.totalPhoneSteps === "number" &&
    typeof state.lifetimeGreenSteps === "number" &&
    typeof state.points === "number" &&
    typeof state.streak === "number" &&
    typeof state.greenWalks === "number" &&
    typeof state.activeSeconds === "number" &&
    Array.isArray(state.transactions)
  );
}

export function loadDemoState(): GreenWalkDemoState {
  if (typeof window === "undefined") return defaultDemoState;

  try {
    const raw = window.localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) return defaultDemoState;
    const parsed = JSON.parse(raw) as unknown;
    return isDemoState(parsed) ? parsed : defaultDemoState;
  } catch {
    return defaultDemoState;
  }
}

export function saveDemoState(state: GreenWalkDemoState) {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state));
  window.dispatchEvent(new CustomEvent(DEMO_EVENT, { detail: state }));
}

export function resetDemoState() {
  saveDemoState(defaultDemoState);
  return defaultDemoState;
}
