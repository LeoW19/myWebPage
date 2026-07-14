export type Project = {
  slug: string;
  title: string;
  tags: string[];
  description: string;
};

export const projects: Project[] = [
  {
    slug: "mdku-demonstrator",
    title: "MDKU Demonstrator",
    tags: ["HTML", "JavaScript", "CSS"],
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  },
  {
    slug: "masterthesis-hyperspektrale-mikroskopie",
    title: "Masterthesis: Krebsklassifizierung hyperspektraler Mikroskopiedaten",
    tags: ["Python", "TensorFlow", "Deep Learning"],
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
];
