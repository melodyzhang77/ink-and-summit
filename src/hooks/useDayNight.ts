"use client";

import { useEffect, useState } from "react";

function isNightTime(date: Date = new Date()): boolean {
  const hour = date.getHours();
  return hour < 6 || hour >= 18;
}

/**
 * Reflects the user's local time as a Day/Night theme (per PRD).
 * 06:00–18:00 → day, otherwise night. Re-checks every minute so the scene
 * can transition if the app is left open across dusk.
 */
export function useDayNight(): boolean {
  const [isNight, setIsNight] = useState<boolean>(() => false);

  useEffect(() => {
    const update = () => setIsNight(isNightTime());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("night", isNight);
  }, [isNight]);

  return isNight;
}
