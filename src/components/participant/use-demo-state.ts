"use client";

import { useEffect, useState } from "react";

import {
  getDemoEventName,
  defaultDemoState,
  loadDemoState,
  type GreenWalkDemoState,
} from "./demo-state";

export function useDemoState(userId: string) {
  const [state, setState] = useState<GreenWalkDemoState>(defaultDemoState);

  useEffect(() => {
    const eventName = getDemoEventName(userId);
    setState(loadDemoState(userId));
    const sync = () => setState(loadDemoState(userId));
    window.addEventListener("storage", sync);
    window.addEventListener(eventName, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(eventName, sync);
    };
  }, [userId]);

  return [state, setState] as const;
}
