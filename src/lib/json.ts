import type { Prisma } from "@prisma/client";

/**
 * MariaDB has no array columns, so string lists are stored as JSON arrays.
 * This reads them back defensively (bad or legacy data becomes []).
 */
export function jsonStringArray(value: Prisma.JsonValue | null | undefined): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
}
