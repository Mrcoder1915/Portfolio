import type { IconType } from "react-icons";

export type project = {
  project_id: number;
  project_title: string;
  project_tag: string;
  project_description: string;
  project_link?: string;
  project_link_label?: string;
  project_github?: string;
  project_image?: string;
  project_screenshots?: string[]; // portrait phone screens, shown side by side
  highlights: string[];
  icon: IconType;
  accent: string; // tailwind gradient classes
  technology: { name: string; icon: IconType }[];
};
