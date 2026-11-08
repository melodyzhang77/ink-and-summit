"use client";

import { useEffect } from "react";
import type { Method } from "@/lib/types";
import { useLanguage } from "@/context/LanguageContext";

interface CollectionDrawerProps {
  savedMethods: Method[];
  onClose: () => void;
  onOpenMethod: (method: Method) => void;
  onClearAll: () => void;
}

export function CollectionDrawer({
  savedMethods,
  onClose,
  onOpenMethod,
  onClearAll,
}: CollectionDrawerProps) {
  const { lang, t } = useLanguage();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-40">
      <button
        type="button"
        aria-label={t.close}
        onClick={onClose}
        className="animate-fade-in absolute inset-0 bg-ink/50 backdrop-blur-sm"
      />

      <aside
        className="animate-slide-up absolute right-0 top-0 flex h-full w-full max-w-sm flex-col border-l border-line bg-card p-6 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label={t.collection}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold text-fg">
            {t.collection}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="flex h-8 w-8 items-center justify-center rounded-full text-fg-muted transition-colors hover:bg-card-2 hover:text-fg"
          >
            <span aria-hidden="true" className="text-lg leading-none">
              ×
            </span>
          </button>
        </div>

        <div className="scroll-soft mt-4 min-h-0 flex-1 overflow-y-auto pr-1">
          {savedMethods.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line p-6 text-center">
              <p className="font-serif text-lg text-fg">{t.emptyTitle}</p>
              <p className="mt-1 text-sm text-fg-muted">{t.emptyBody}</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {savedMethods.map((m) => (
                <li key={m.id}>
                  <button
                    type="button"
                    onClick={() => onOpenMethod(m)}
                    className="w-full rounded-2xl border border-line bg-card-2 p-4 text-left transition-colors hover:border-fg"
                  >
                    <p className="font-serif text-base font-semibold leading-snug text-fg">
                      {lang === "cn" ? m.titleCn : m.titleEn}
                    </p>
                    <p className="mt-0.5 text-xs text-fg-muted">{m.scholar}</p>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {savedMethods.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="mt-4 self-start text-sm text-fg-muted underline transition-colors hover:text-fg"
          >
            {t.clearAll}
          </button>
        )}
      </aside>
    </div>
  );
}
