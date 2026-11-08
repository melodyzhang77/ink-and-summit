"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import type { Language } from "@/lib/types";
import { ui, type Dict } from "@/lib/i18n";
import { useLocalStorage, notifyStorageChange } from "@/hooks/useLocalStorage";

const STORAGE_KEY = "ink-summit:lang";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Dict;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const stored = useLocalStorage(STORAGE_KEY, "en");
  const lang: Language = stored === "cn" ? "cn" : "en";

  useEffect(() => {
    document.documentElement.lang = lang === "cn" ? "zh-CN" : "en";
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang: (next: Language) => {
        if (typeof window === "undefined") return;
        window.localStorage.setItem(STORAGE_KEY, next);
        notifyStorageChange();
      },
      t: ui[lang],
    }),
    [lang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
