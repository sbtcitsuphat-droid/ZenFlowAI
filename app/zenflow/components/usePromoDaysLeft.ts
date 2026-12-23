"use client";

import { useSyncExternalStore } from "react";

const DAY_MS = 86_400_000;

function subscribeMinute(onChange: () => void): () => void {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
}

/**
 * Days until the promotion ends, the last day counted as 1 and 0 once it has ended.
 * null while the page is still static HTML.
 */
export function usePromoDaysLeft(endIso: string): number | null {
  return useSyncExternalStore<number | null>(
    subscribeMinute,
    () => Math.max(0, Math.ceil((Date.parse(endIso) - Date.now()) / DAY_MS)),
    () => null
  );
}
