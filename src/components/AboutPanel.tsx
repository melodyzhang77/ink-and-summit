"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";

interface AboutPanelProps {
  onClose: () => void;
}

export function AboutPanel({ onClose }: AboutPanelProps) {
  const { lang, t } = useLanguage();
  const panelRef = useRef<HTMLDivElement>(null);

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

  const isEn = lang === "en";

  return (
    <div className="fixed inset-0 z-40">
      <button
        type="button"
        aria-label={t.close}
        onClick={onClose}
        className="animate-fade-in absolute inset-0 bg-ink/50 backdrop-blur-sm"
      />

      <aside
        ref={panelRef}
        tabIndex={-1}
        className="animate-slide-up absolute left-0 top-0 flex h-full w-full max-w-sm flex-col border-r border-line bg-card p-6 shadow-2xl outline-none"
        role="dialog"
        aria-modal="true"
        aria-label={t.about}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold text-fg">
            {t.about}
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

        <div className="scroll-soft mt-6 min-h-0 flex-1 overflow-y-auto pr-1 space-y-6">
          {/* Logo */}
          <div className="flex justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-256.jpg"
              alt="Ink and Summit"
              className="h-32 w-32 rounded-2xl object-cover shadow-lg"
            />
          </div>

          {/* Project intro */}
          <div className="text-center">
            <h3 className="font-serif text-lg font-semibold text-fg">
              {t.aboutTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-fg-muted">
              {t.aboutBody}
            </p>
          </div>

          {/* Team */}
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-widest text-fg-muted">
              {lang === "en" ? "People" : "团队"}
            </p>

            {/* Founder — highlighted */}
            <div className="rounded-2xl border-2 border-gold bg-card-2 p-4">
              <p className="text-[11px] uppercase tracking-widest text-gold">
                {t.founder}
              </p>
              <p className="mt-1 font-serif text-lg font-semibold text-fg">
                Melody Zhang
              </p>
              <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                {isEn
                  ? "Sociologist & Curator (PhD, University of Manchester). Researches social mobility, digital inequality, and the imagined geographies of Southwest China. Former Writing Fellow at the School of Social Sciences, University of Manchester, now an independent scholar."
                  : "社会学家与策展人（曼彻斯特大学博士）。研究社会流动、数字不平等与中国西南的想象地理。曾任曼彻斯特大学社会科学学院写作研究员，现为独立学者。"}
              </p>
            </div>

            {/* Collaborator */}
            <div className="rounded-2xl border border-line bg-card-2 p-4">
              <p className="text-[11px] uppercase tracking-widest text-fg-muted">
                {t.collaborator}
              </p>
              <p className="mt-1 font-serif text-base font-semibold text-fg">
                {isEn ? "Deep Description Lab" : "深描实验室"}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                {isEn
                  ? "Deep Description Lab brings social science perspectives into everyday life through accessible yet rigorous humanities education and place-based cultural experiences, giving participants transferable, applicable social science knowledge and analytical tools."
                  : "深描实验室致力于让社科视角惠及日常生活，提供轻松而不失专业的人文社科教育和在地文化体验，让参与者获取可转化、可应用的社科知识和分析工具。"}
              </p>
            </div>
          </div>

          {/* legal links */}
          <div className="flex items-center gap-4 border-t border-line pt-4 text-xs text-fg-muted">
            <Link href="/privacy" className="underline underline-offset-2 transition-colors hover:text-fg">
              {t.privacy}
            </Link>
            <Link href="/terms" className="underline underline-offset-2 transition-colors hover:text-fg">
              {t.terms}
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}