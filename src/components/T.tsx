import type { ReactNode } from "react";
import { strings, type StringKey } from "@/i18n/strings";

/**
 * Renders both languages; CSS hides the inactive one (see globals.css).
 * Works in Server Components, so static pages stay static and never flash
 * the wrong language before hydration.
 */
export function T({ en, ur }: { en: ReactNode; ur: ReactNode }) {
  return (
    <>
      <span className="t-en" lang="en">
        {en}
      </span>
      <span className="t-ur" lang="ur" dir="rtl">
        {ur}
      </span>
    </>
  );
}

/** Shorthand for UI strings: <S k="heroTitle" /> */
export function S({ k }: { k: StringKey }) {
  return <T en={strings[k].en} ur={strings[k].ur} />;
}
