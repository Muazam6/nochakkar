/** Shared by client components and Zod schemas (kept separate so the client bundle doesn't pull in Zod). */
export const REPORT_TYPES = [
  "FEE_CHANGE",
  "STEP_CHANGE",
  "DOCUMENT_CHANGE",
  "OFFICE_INFO",
  "AGENT_OVERCHARGE",
  "OTHER",
] as const;
export type ReportTypeKey = (typeof REPORT_TYPES)[number];
