"use client";

import { useEffect, useRef } from "react";
import type { Method } from "@/lib/types";
import { useLanguage } from "@/context/LanguageContext";
import { NodeGlyph } from "./NodeGlyph";
import { ShareButton } from "./ShareButton";
import { SaveButton } from "./SaveButton";

interface MethodModalProps {
  method: Method;
  isSaved: boolean;
  hasEmail: boolean;
  onToggleSave: (email?: string) => void;
  onClose: () => void;
}

export function MethodModal({
  method,
  isSaved,
  hasEmail,
  onToggleSave,
  onClose,
}: MethodModalProps) {
  const { lang, t } = useLanguage();
  const panelRef = useRef<HTMLDivElement>(null);

  const title = lang === "cn" ? method.titleCn : method.titleEn;
  const summary = lang === "cn" ? method.summaryCn : method.summaryEn;
  const how = lang === "cn" ? method.howCn : method.howEn;
  const sample = lang === "cn" ? method.sampleCn : method.sampleEn;
  const topologyLabel =
    method.topology === "tree" ? t.categoryCollection : t.categoryAnalysis;

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    panelRef.current?.focus();
  }, []);

  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        type="button"
        aria-label={t.close}
        onClick={onClose}
        className="animate-fade-in absolute inset-0 bg-ink/50 backdrop-blur-sm"
      />

      <div
        ref={panelRef}
        tabIndex={-1}
        className="animate-pop-in relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-line bg-card shadow-2xl outline-none sm:rounded-3xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full text-fg-muted transition-colors hover:bg-card-2 hover:text-fg"
        >
          <span aria-hidden="true" className="text-lg leading-none">
            ×
          </span>
        </button>

        <div className="grid gap-6 p-6 sm:grid-cols-[180px_1fr] sm:p-8">
          {/* image — the method's botanical glyph */}
          <div className="flex flex-col items-center gap-3 sm:pt-1">
            <div className="flex h-40 w-40 items-center justify-center rounded-full border border-line bg-card-2">
              <svg viewBox="-32 -34 64 68" className="h-28 w-28" aria-hidden="true">
                <NodeGlyph topology={method.topology} />
              </svg>
            </div>
            <p className="text-center text-xs uppercase tracking-widest text-fg-muted">
              {topologyLabel}
            </p>
          </div>

          {/* name + main text */}
          <div>
            <h2 className="pr-8 font-serif text-2xl font-semibold leading-tight text-fg sm:text-3xl">
              {title}
            </h2>

            <p className="mt-4 text-xs uppercase tracking-widest text-fg-muted">
              {t.whatIs}
            </p>
            <p className="mt-1 text-base leading-relaxed text-fg">{summary}</p>

            <p className="mt-4 text-xs uppercase tracking-widest text-fg-muted">
              {t.howToConduct}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-fg-muted">{how}</p>

            <div className="mt-4 rounded-2xl border border-line bg-card-2 p-4">
              <p className="text-xs uppercase tracking-widest text-fg-muted">
                {t.researchSample}
              </p>
              <p className="mt-1 font-serif text-base font-semibold text-fg">
                {method.scholar}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-fg-muted">{sample}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line px-6 py-4 sm:px-8">
          <a
            href={method.paperUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 self-start rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream transition-opacity hover:opacity-90"
          >
            {t.readPaper}
            <span aria-hidden="true">↗</span>
          </a>
          <div className="flex items-center gap-2">
            <SaveButton
              isSaved={isSaved}
              hasEmail={hasEmail}
              onToggle={onToggleSave}
            />
            <ShareButton title={title} />
          </div>
        </div>
      </div>
    </div>
  );
}
