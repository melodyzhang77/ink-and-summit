"use client";

import { useSyncExternalStore } from "react";

const CHANGE_EVENT = "ink-summit:storage-change";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
  };
}

function getSnapshot(key: string, fallback: string): string {
  const raw = window.localStorage.getItem(key);
  return raw === null ? fallback : raw;
}

/** Dispatch after writing so same-tab subscribers re-read. */
export function notifyStorageChange(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * localStorage-backed value as a string, via useSyncExternalStore.
 * Returns the raw stored string (or `fallback`), so callers parse as needed.
 * The third argument (server snapshot) keeps SSR and first client render in
 * sync, avoiding hydration mismatches.
 */
export function useLocalStorage(key: string, fallback: string): string {
  return useSyncExternalStore(
    subscribe,
    () => getSnapshot(key, fallback),
    () => fallback
  );
}
