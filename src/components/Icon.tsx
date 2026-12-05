/**
 * Inline stroke icons (24×24). No icon library: a few hundred bytes total.
 */
const PATHS: Record<string, string> = {
  car: "M5 16h14M3 16v-3l2.2-5.2A2 2 0 0 1 7 6.5h10a2 2 0 0 1 1.8 1.3L21 13v3M3 16v2h3v-2M18 16v2h3v-2M3 13h18M7 13.5h.01M17 13.5h.01",
  "id-card": "M3 6h18v12H3zM7 10a2 2 0 1 0 4 0 2 2 0 0 0-4 0M6 15c.6-1.2 1.7-2 3-2s2.4.8 3 2M14 10h4M14 13h4",
  passport: "M6 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6zM12 8a3 3 0 1 0 0 6 3 3 0 0 0 0-6M9 17h6",
  shield: "M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6zM9 12l2 2 4-4",
  home: "M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6",
  graduation: "M2 9l10-5 10 5-10 5zM6 11v5c3.5 2.7 8.5 2.7 12 0v-5M22 9v6",
  briefcase: "M3 8h18v12H3zM8 8V5h8v3M3 13h18M11 13v2h2v-2",
  search: "M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15M21 21l-5.2-5.2",
  pin: "M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12zM12 6.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5",
  check: "M5 12.5l4.5 4.5L19 7.5",
  alert: "M12 3l10 18H2zM12 10v4M12 17.5h.01",
  chevron: "M9 6l6 6-6 6",
  x: "M6 6l12 12M18 6L6 18",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3",
  plus: "M12 5v14M5 12h14",
  download: "M12 4v11M7 10l5 5 5-5M5 20h14",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M2.5 20c.8-3.4 3.4-5.5 6.5-5.5s5.7 2.1 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.8c1.8.7 3 2.6 3.5 5.2",
  plane: "M10.5 20l1.5-6-6.5 2L4 14.5l7-5V5a1.5 1.5 0 0 1 3 0v4.5l7 5-1.5 1.5-6.5-2 1.5 6-2 .5-1.5-3.5-1.5 3.5z",
  heart: "M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10",
  phone: "M8 2.5h8a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5M11 18h2",
  bolt: "M13 2.5L5 13.5h6l-1 8 8-11h-6z",
  offline: "M2 8.5a15 15 0 0 1 4.3-2.7M9.7 5.1A15 15 0 0 1 22 8.5M5 12a10 10 0 0 1 3.4-2M13.5 9.6A10 10 0 0 1 19 12M8.5 15.5a5 5 0 0 1 7 0M12 19h.01M3 3l18 18",
};

export type IconName = keyof typeof PATHS | (string & {});

export function Icon({
  name,
  size = 24,
  className,
  strokeWidth = 1.75,
  title,
}: {
  name: IconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
  title?: string;
}) {
  const d = PATHS[name] ?? PATHS.check;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      <path d={d} />
    </svg>
  );
}

export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true">
      <rect width="512" height="512" rx="96" fill="#0F172A" />
      <circle cx="256" cy="256" r="150" fill="none" stroke="#059669" strokeWidth="32" />
      <path
        d="M184 262 L236 314 L334 208"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="40"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
