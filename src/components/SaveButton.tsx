"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/context/LanguageContext";

interface SaveButtonProps {
  isSaved: boolean;
  hasEmail: boolean;
  onToggle: (email?: string) => void;
}

export function SaveButton({ isSaved, hasEmail, onToggle }: SaveButtonProps) {
  const { t } = useLanguage();
  const [showEmail, setShowEmail] = useState(false);
  const [email, setEmail] = useState("");

  function handleClick() {
    if (isSaved) {
      onToggle();
      return;
    }
    if (hasEmail) {
      onToggle();
      return;
    }
    setShowEmail(true);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = email.trim();
    if (!value) return;
    onToggle(value);
    setEmail("");
    setShowEmail(false);
  }

  if (!isSaved && showEmail) {
    return (
      <form onSubmit={handleSubmit} className="space-y-2">
        <p className="text-sm text-fg-muted">{t.emailPrompt}</p>
        <div className="flex gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.emailPlaceholder}
            className="min-w-0 flex-1 rounded-full border border-line bg-card-2 px-3 py-2 text-sm text-fg outline-none placeholder:text-fg-muted focus:border-fg"
          />
          <button
            type="submit"
            className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream"
          >
            {t.save}
          </button>
        </div>
        <p className="text-xs text-fg-muted">{t.emailPrivacy}</p>
      </form>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isSaved}
      className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
        isSaved
          ? "bg-ink text-cream"
          : "border border-line text-fg hover:bg-card-2"
      }`}
    >
      {isSaved ? t.saved : t.saveMethod}
    </button>
  );
}
