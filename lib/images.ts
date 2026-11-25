/**
 * Photo slots used across the site.
 * Save a file in public/images/ with the matching name (.jpg, .jpeg, .png or .webp)
 * and it replaces the placeholder on the next build or page refresh.
 * Prompts for each image are in IMAGE-PROMPTS.md.
 */
export const images = {
  hero: {
    file: "hero-campus",
    ratio: "4 / 5",
    alt: "Students walking across the courtyard of Bismillah Educational Complex",
  },
  school: {
    file: "school-classroom",
    ratio: "4 / 3",
    alt: "Young pupils writing in their notebooks in a classroom",
  },
  academy: {
    file: "academy-students",
    ratio: "4 / 3",
    alt: "Matric students working through a textbook question together",
  },
  exam: {
    file: "test-series-exam",
    ratio: "3 / 2",
    alt: "Students writing a test in a quiet examination hall",
  },
  forces: {
    file: "forces-coaching",
    ratio: "4 / 3",
    alt: "Boys preparing for military college entry during morning drill",
  },
  campus: {
    file: "campus-building",
    ratio: "21 / 9",
    alt: "The campus of Bismillah Educational Complex in Chak No. 223 J/B",
  },
  assembly: {
    file: "life-assembly",
    ratio: "4 / 5",
    alt: "Students standing in lines at the morning assembly",
  },
  results: {
    file: "life-result-day",
    ratio: "4 / 3",
    alt: "A student receiving a certificate on result day",
  },
  sports: {
    file: "life-sports",
    ratio: "4 / 3",
    alt: "Students playing cricket on the school ground",
  },
  parents: {
    file: "life-parents",
    ratio: "16 / 9",
    alt: "A teacher discussing a report card with a parent",
  },
} as const;

export type ImageKey = keyof typeof images;
