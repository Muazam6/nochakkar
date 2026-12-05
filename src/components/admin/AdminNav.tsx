"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/admin", label: "Dashboard", exact: true },
  { href: "/admin/guides", label: "Guides" },
  { href: "/admin/offices", label: "Offices" },
  { href: "/admin/reports", label: "Reports" },
  { href: "/admin/demand", label: "Demand" },
];

export function AdminNav({ pendingReports }: { pendingReports: number }) {
  const path = usePathname() ?? "";
  return (
    <nav aria-label="Admin" className="mx-auto max-w-6xl overflow-x-auto px-2">
      <ul className="flex gap-1">
        {ITEMS.map((item) => {
          const active = item.exact ? path === item.href : path.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-11 items-center gap-1.5 border-b-2 px-3 text-sm font-semibold ${
                  active ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {item.label}
                {item.href === "/admin/reports" && pendingReports > 0 && (
                  <span className="num rounded-full bg-amber px-1.5 text-xs font-bold text-white">{pendingReports}</span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
