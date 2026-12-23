import data from "../content/projects.json";

export type Project = {
  title: string;
  description: string;
  why?: { label: string; text: string } | null;
  tags: string[];
};

// Edited from /admin (src/content/projects.json).
export const projects: Project[] = data;
