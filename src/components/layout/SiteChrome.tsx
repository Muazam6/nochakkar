"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Public pages get the citizen navbar/footer; /admin has its own chrome.
 * Navbar and Footer stay Server Components: they're passed in as props.
 */
export function SiteChrome({ nav, footer, children }: { nav: ReactNode; footer: ReactNode; children: ReactNode }) {
  const isAdmin = usePathname()?.startsWith("/admin");
  if (isAdmin) return <>{children}</>;
  return (
    <>
      {nav}
      <main id="main" className="flex-1">
        {children}
      </main>
      {footer}
    </>
  );
}
