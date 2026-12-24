import data from "../content/projects.json";

type ProjectData = {
  title: string;
  description: string;
  why?: { label: string; text: string } | null;
  tags?: string[];
  pdf?: string;
  cover?: string;
  details?: string; // Markdown
  gallery?: string[];
  links?: { label: string; url: string }[];
};

export type Project = ProjectData & { slug: string };

const slugify = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "project";

const used = new Map<string, number>();

// Edited from /admin (src/content/projects.json).
export const projects: Project[] = (data as ProjectData[]).map((p) => {
  const base = slugify(p.title);
  const n = (used.get(base) ?? 0) + 1;
  used.set(base, n);
  return {
    ...p,
    slug: n === 1 ? base : `${base}-${n}`,
  };
});
