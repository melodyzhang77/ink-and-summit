"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export function ShareButton({ title }: { title: string }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = window.location.href;
    const text = t.shareText(title);

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch {
        return; // user cancelled the share sheet
      }
    }

    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — nothing to do
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="flex-1 rounded-full border border-line px-4 py-2 text-sm font-semibold text-fg transition-colors hover:bg-card-2"
    >
      {copied ? t.linkCopied : t.share}
    </button>
  );
}
