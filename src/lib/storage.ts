"use client";

import { notifyStorageChange } from "@/hooks/useLocalStorage";

export const STORAGE_KEYS = {
  saved: "ink-summit:saved",
  discovered: "ink-summit:discovered",
  email: "ink-summit:email",
} as const;

/**
 * Local-first persistence. When Supabase is wired in later, this module is the
 * single seam to swap for server-backed reads/writes (see agent_docs/tech_stack.md).
 */

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    notifyStorageChange();
  } catch {
    // storage may be unavailable (private mode / quota) — fail silently
  }
}

export const storage = {
  getSaved: (): string[] => readJson<string[]>(STORAGE_KEYS.saved, []),
  setSaved: (ids: string[]): void => writeJson(STORAGE_KEYS.saved, ids),
  getDiscovered: (): string[] => readJson<string[]>(STORAGE_KEYS.discovered, []),
  setDiscovered: (ids: string[]): void => writeJson(STORAGE_KEYS.discovered, ids),
  getEmail: (): string | null => readJson<string | null>(STORAGE_KEYS.email, null),
  setEmail: (email: string): void => writeJson(STORAGE_KEYS.email, email),
};
