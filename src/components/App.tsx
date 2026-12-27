"use client";

import { useMemo, useState } from "react";
import { methods, TOTAL_METHODS } from "@/lib/methods";
import type { Method } from "@/lib/types";
import { storage, STORAGE_KEYS } from "@/lib/storage";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useLanguage } from "@/context/LanguageContext";
import { useDayNight } from "@/hooks/useDayNight";
import { MapScene } from "./MapScene";
import { Header } from "./Header";
import { MethodModal } from "./MethodModal";
import { CollectionDrawer } from "./CollectionDrawer";
import { AboutPanel } from "./AboutPanel";
import Link from "next/link";

function parseStringArray(raw: string): string[] {
  try {
    const value = JSON.parse(raw);
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function App() {
  const { lang, t } = useLanguage();
  const isNight = useDayNight();

  const savedJson = useLocalStorage(STORAGE_KEYS.saved, "[]");
  const discoveredJson = useLocalStorage(STORAGE_KEYS.discovered, "[]");
  const emailJson = useLocalStorage(STORAGE_KEYS.email, "null");

  const savedIds = useMemo(() => parseStringArray(savedJson), [savedJson]);
  const discoveredIds = useMemo(
    () => parseStringArray(discoveredJson),
    [discoveredJson]
  );
  const hasEmail = emailJson !== "null";

  const [selected, setSelected] = useState<Method | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  function openMethod(m: Method) {
    setSelected(m);
    const current = storage.getDiscovered();
    if (!current.includes(m.id)) {
      storage.setDiscovered([...current, m.id]);
    }
  }

  function toggleSave(m: Method, email?: string) {
    if (email) storage.setEmail(email);
    const current = storage.getSaved();
    storage.setSaved(
      current.includes(m.id)
        ? current.filter((id) => id !== m.id)
        : [...current, m.id]
    );
  }

  function clearAll() {
    storage.setSaved([]);
  }

  const savedMethods = useMemo(
    () => methods.filter((m) => savedIds.includes(m.id)),
    [savedIds]
  );

  return (
    <main className="relative h-full w-full overflow-hidden">
      <MapScene
        methods={methods}
        lang={lang}
        t={t}
        isNight={isNight}
        savedIds={savedIds}
        onSelect={openMethod}
      />

      <Header
        discovered={discoveredIds.length}
        total={TOTAL_METHODS}
        savedCount={savedIds.length}
        onOpenCollection={() => setDrawerOpen(true)}
        onOpenAbout={() => setAboutOpen(true)}
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex justify-center px-4">
        <p className="rounded-full border border-line bg-card/70 px-4 py-2 text-center text-sm text-fg-muted backdrop-blur-md">
          {t.taglineHint}
        </p>
      </div>

      {/* legal footer */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 pb-1.5 flex justify-center gap-4">
        <Link href="/privacy" className="pointer-events-auto text-[11px] text-fg-muted/50 underline underline-offset-2 transition-colors hover:text-fg-muted">
          {t.privacy}
        </Link>
        <Link href="/terms" className="pointer-events-auto text-[11px] text-fg-muted/50 underline underline-offset-2 transition-colors hover:text-fg-muted">
          {t.terms}
        </Link>
      </div>

      {selected && (
        <MethodModal
          method={selected}
          isSaved={savedIds.includes(selected.id)}
          hasEmail={hasEmail}
          onToggleSave={(email) => toggleSave(selected, email)}
          onClose={() => setSelected(null)}
        />
      )}

      {aboutOpen && (
        <AboutPanel onClose={() => setAboutOpen(false)} />
      )}

      {drawerOpen && (
        <CollectionDrawer
          savedMethods={savedMethods}
          onClose={() => setDrawerOpen(false)}
          onOpenMethod={(m) => {
            setDrawerOpen(false);
            openMethod(m);
          }}
          onClearAll={clearAll}
        />
      )}
    </main>
  );
}
