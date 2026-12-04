// Helpers shared by the Projects page, the homepage "Selected Work" and the case study pages.
// All project content lives in src/config.ts; nothing is duplicated here.

export const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ı/g, "i")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const projectSlug = (p: any): string => p.slug ?? slugify(p.name);

/** Primary category = first entry of `fields`. */
export const primaryCategory = (p: any): string => p.fields?.[0] ?? p.type ?? "Project";

/** Completion year: the last 4-digit year found in `date` (e.g. "Mar 2026 - Jun 2026" -> "2026"). */
export const projectYear = (p: any): string | undefined => {
  const years = String(p.date ?? "").match(/\b(?:19|20)\d{2}\b/g);
  return years ? years[years.length - 1] : undefined;
};

export const teamLabel = (p: any): string | undefined =>
  p.team ? (p.team === 1 ? "Solo" : `Team of ${p.team}`) : undefined;

/** Filter order. Categories with no projects are not shown. */
export const categoryOrder = [
  "Machine Learning",
  "Applied AI",
  "Data Analytics",
  "Data Visualization",
  "Research",
  "Hackathons",
];
