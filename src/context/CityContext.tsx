"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { cityBySlug } from "@/lib/reference";

export const CITY_STORAGE_KEY = "nc-city";
/** "all" means All Pakistan; otherwise a city slug. */
export type CityKey = "all" | (string & {});

interface CityContextValue {
  city: CityKey;
  setCity: (city: CityKey) => void;
}

const CityContext = createContext<CityContextValue | null>(null);

export function CityProvider({ children }: { children: ReactNode }) {
  const [city, setCityState] = useState<CityKey>("all");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CITY_STORAGE_KEY);
      if (saved && (saved === "all" || cityBySlug(saved))) setCityState(saved);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const setCity = useCallback((next: CityKey) => {
    const valid = next === "all" || cityBySlug(next) ? next : "all";
    setCityState(valid);
    try {
      localStorage.setItem(CITY_STORAGE_KEY, valid);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const value = useMemo(() => ({ city, setCity }), [city, setCity]);
  return <CityContext.Provider value={value}>{children}</CityContext.Provider>;
}

export function useCity(): CityContextValue {
  const ctx = useContext(CityContext);
  if (!ctx) throw new Error("useCity must be used inside <CityProvider>");
  return ctx;
}
