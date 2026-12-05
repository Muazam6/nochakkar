"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { strings, type Lang, type StringKey } from "@/i18n/strings";

export const LANG_STORAGE_KEY = "nc-lang";

/**
 * Runs in <head> before first paint so an Urdu reader never sees an LTR
 * English flash. Kept tiny and dependency-free on purpose.
 */
export const languageBootScript = `try{var l=localStorage.getItem("${LANG_STORAGE_KEY}");if(l==="ur"){var d=document.documentElement;d.lang="ur";d.dir="rtl";d.setAttribute("data-lang","ur")}}catch(e){}`;

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
  /** For attributes that can't use <T>/<S>: placeholders, aria-labels, share text. */
  t: (key: StringKey) => string;
  /** Pick the right field from a bilingual record. */
  pick: (en: string, ur: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function applyToDocument(lang: Lang) {
  const el = document.documentElement;
  el.lang = lang;
  el.dir = lang === "ur" ? "rtl" : "ltr";
  el.setAttribute("data-lang", lang);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Sync React state with whatever the boot script already applied.
  useEffect(() => {
    if (document.documentElement.getAttribute("data-lang") === "ur") setLangState("ur");
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    applyToDocument(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      /* private mode / storage full: language still switches for this visit */
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      toggle: () => setLang(lang === "en" ? "ur" : "en"),
      t: (key) => strings[key][lang],
      pick: (en, ur) => (lang === "ur" && ur ? ur : en),
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}
