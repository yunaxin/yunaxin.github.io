// Grouping, ordering and small formatting helpers for the Experience page.
// All content lives in src/config.ts.

const MONTHS: Record<string, number> = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
};

/** "Mar 2026 - Jun 2026" / "Oct 2026 - Present" -> comparable month numbers */
export function parseRange(range: string) {
  const found = [...range.matchAll(/([A-Za-z]{3})[a-z]*\.?\s+(\d{4})/g)];
  const toMonth = (m: RegExpMatchArray) => Number(m[2]) * 12 + (MONTHS[m[1].toLowerCase()] ?? 0);
  const start = found[0] ? toMonth(found[0]) : 0;
  const ongoing = /present/i.test(range);
  const end = ongoing ? Infinity : found[1] ? toMonth(found[1]) : start;
  return { start, end, ongoing };
}

export const sections = [
  { id: "technical", title: "Research & Technical Experience", primary: true },
  { id: "teaching", title: "Teaching & Campus Employment", primary: false },
  { id: "leadership", title: "Leadership & Involvement", primary: false },
];

// Existing `category` values -> page sections
const sectionOf = (e: any) =>
  e.category === "leadership"
    ? "leadership"
    : e.category === "parttime" || e.category === "volunteer"
      ? "teaching"
      : "technical";

/** Employment type, only where the existing data supports it. */
export function typeLabel(e: any): string | undefined {
  if (e.category === "parttime") return "Part-time";
  if (e.category === "volunteer") return "Volunteer";
  if (/intern/i.test(e.title)) return "Internship";
  return undefined;
}

/** Sections -> roles, newest first. Every position is its own entry (no grouping by organization). */
export function groupExperience(experience: any[]) {
  const newestFirst = (a: any, b: any) => {
    // an explicit `order` (when both roles have one) wins over the dates
    if (a.order !== undefined && b.order !== undefined) return a.order - b.order;
    const ra = parseRange(a.dateRange);
    const rb = parseRange(b.dateRange);
    return rb.end - ra.end || rb.start - ra.start;
  };

  return sections
    .map((section) => ({
      ...section,
      roles: experience.filter((e) => sectionOf(e) === section.id).sort(newestFirst),
    }))
    .filter((s) => s.roles.length > 0);
}

const esc = (t: string) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Escapes the text and gives dataset sizes / metrics a light emphasis (wording is unchanged). */
export function emphasizeNumbers(text: string): string {
  return esc(text).replace(/\$?\d[\d,]*(?:\.\d+)?(?:K|%|\+)?/g, (m) =>
    /[.,K%+$]/.test(m) || m.replace(/\D/g, "").length >= 2 ? `<span class="num">${m}</span>` : m
  );
}

/**
 * Bullets for one role, in display order. `extra` ones only show when the role is expanded.
 * - With `brief`: brief bullets first, then `details`. The role's `bullets` are not displayed.
 * - Without: every bullet in its written order; `highlights` (default: the first two) stay visible,
 *   the others are `extra`, so the expanded list reads exactly as written.
 */
export function splitBullets(role: any) {
  const norm = (x: any, extra: boolean) =>
    typeof x === "string" ? { text: x, planned: false, extra } : { text: x.text, planned: !!x.planned, extra };
  if (role.brief) {
    return [...role.brief.map((b: any) => norm(b, false)), ...(role.details ?? []).map((b: any) => norm(b, true))];
  }
  const all: string[] = role.bullets ?? [];
  const planned = new Set<number>(role.planned ?? []);
  const keep = new Set<number>(role.highlights ?? (all.length > 2 ? [0, 1] : all.map((_, i) => i)));
  return all.map((text, i) => ({ text, planned: planned.has(i), extra: !keep.has(i) }));
}
