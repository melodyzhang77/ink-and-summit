"use client";

import { useLanguage } from "@/context/LanguageContext";
import { LanguageToggle } from "./LanguageToggle";

interface HeaderProps {
  discovered: number;
  total: number;
  savedCount: number;
  onOpenCollection: () => void;
  onOpenAbout: () => void;
}

export function Header({
  discovered,
  total,
  savedCount,
  onOpenCollection,
  onOpenAbout,
}: HeaderProps) {
  const { t } = useLanguage();

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-wrap items-start justify-between gap-3 p-3 sm:p-5">
      {/* Left: logo + about */}
      <div className="pointer-events-auto flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenAbout}
          className="flex items-center gap-2.5 rounded-full border border-line bg-card/80 px-2 py-1.5 pr-4 backdrop-blur-md transition-colors hover:bg-card-2"
          aria-label={t.about}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-64.jpg"
            alt="Ink and Summit"
            className="h-9 w-9 rounded-full object-cover"
          />
          <span className="font-serif text-base font-semibold leading-none text-fg">
            {t.name}
          </span>
        </button>
      </div>

      {/* Right: stats + actions */}
      <div className="pointer-events-auto flex flex-wrap items-center gap-2 sm:gap-3">
        <div className="flex items-center gap-2 rounded-full border border-line bg-card/80 px-3 py-1.5 text-sm font-medium text-fg backdrop-blur-md">
          <span className="text-fg-muted">{t.discovered}</span>
          <span className="tabular-nums">
            {discovered}/{total}
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenCollection}
          className="flex items-center gap-1.5 rounded-full border border-line bg-card/80 px-3 py-1.5 text-sm font-medium text-fg backdrop-blur-md transition-colors hover:bg-card-2"
        >
          <span>{t.collection}</span>
          <span className="rounded-full bg-ink px-1.5 text-xs tabular-nums text-cream">
            {savedCount}
          </span>
        </button>

        <LanguageToggle />
      </div>
    </header>
  );
}