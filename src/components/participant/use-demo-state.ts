"use client";

import { useEffect, useState } from "react";

import {
  DEMO_EVENT,
  defaultDemoState,
  loadDemoState,
  type GreenWalkDemoState,
} from "./demo-state";

export function useDemoState() {
  const [state, setState] = useState<GreenWalkDemoState>(defaultDemoState);

  useEffect(() => {
    setState(loadDemoState());
    const sync = () => setState(loadDemoState());
    window.addEventListener("storage", sync);
    window.addEventListener(DEMO_EVENT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(DEMO_EVENT, sync);
    };
  }, []);

  return [state, setState] as const;
}
