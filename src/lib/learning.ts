import data from "../content/learning.json";

export type Note = {
  title: string;
  description: string;
  file: string; // PDF placed in public/learning/
};

// Edited from /admin (src/content/learning.json).
export const notes: Note[] = data;
