/**
 * Every fact about the institution lives in this file.
 * Change a phone number, address or class list here and the whole site follows.
 */

export const site = {
  name: "Bismillah Educational Complex",
  shortName: "BEC",
  motto: "Morals, Mastery, Mission",
  formalName: "Bismillah Pak Forces Coaching & Educational Academy",
  system: "Forces Academy & School System",
  emis: "334120651",
  description:
    "Bismillah Educational Complex, Chak No. 223 J/B, Tehsil Bhowana, Chiniot: school from Play Group to Matric, Matric and Intermediate academy, Pak Forces coaching and the Bismillah Test Series for Punjab boards.",
  director: "Muhammad Usman Khichi",
  phoneDisplay: "0300-7980055",
  phoneIntl: "+923007980055",
  phone2Display: "0317-9880055",
  phone2Intl: "+923179880055",
  whatsappNumber: "923007980055",
  email: "bismillahacademy223@gmail.com",
  address: {
    line1: "Chak No. 223 J/B",
    line2: "Tehsil Bhowana, District Chiniot",
    line3: "Punjab, Pakistan",
  },
  facebookPage: "https://www.facebook.com/bismillahacademy223/",
  facebookGroup: "https://www.facebook.com/groups/bismillahacademy223",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Chak+No+223+JB+Bhowana+Chiniot",
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/school", label: "School" },
  { href: "/academy", label: "Academy" },
  { href: "/test-series", label: "Test Series" },
  { href: "/forces-coaching", label: "Forces Coaching" },
  { href: "/study-material", label: "Study Material" },
  { href: "/contact", label: "Contact" },
] as const;

export const schoolLevels = [
  {
    name: "Early Years",
    classes: "Play Group, Nursery, Prep",
    focus: "Letters, numbers, speaking with confidence, daily duas and good habits.",
  },
  {
    name: "Primary",
    classes: "Class 1 to 5",
    focus: "Reading and handwriting in Urdu and English, sound arithmetic, Islamiat.",
  },
  {
    name: "Middle",
    classes: "Class 6 to 8",
    focus: "Stronger Mathematics and Science, written answers, forces entry preparation.",
  },
  {
    name: "Matric",
    classes: "Class 9 and 10",
    focus: "Punjab board syllabus with chapter tests and the grand test series.",
  },
] as const;

export const testStages = [
  {
    title: "Chapter-wise tests",
    text: "A short paper after each chapter, prepared in more than one version, so gaps are found while the chapter is still fresh.",
  },
  {
    title: "Half-book tests",
    text: "The first and second half of the book are examined separately, bringing earlier chapters back into revision.",
  },
  {
    title: "Full-book tests",
    text: "The complete syllabus in one sitting, with time limits that train students to finish the paper.",
  },
  {
    title: "Grand test series",
    text: "A dated schedule for the whole session, shared in advance with subjects and chapters for every test day.",
  },
] as const;

/** From the 2025-26 test series papers. */
export const deen = [
  "Darood-o-Salam is recited three times before every test.",
  "Tarjama-tul-Quran is examined in the test series, alongside every other subject.",
  "Science papers connect lessons to the Quran, such as how the Quran asks us to study life.",
  "Every paper carries the line: Islam was a super-power, Islam will be a super-power.",
  "Islamiat and Islamic manners are taught from the earliest classes.",
];

export const dunya = [
  "Punjab board syllabus from Play Group to 2nd Year.",
  "Chapter, half-book, full-book and grand tests through the whole session.",
  "Bilingual papers, with every question in English and Urdu.",
  "Pak Forces coaching for students aiming at Military College entry.",
];

/** Steps of the Bismillah Educational Support Program (BESP), from the 2025-26 cover page. */
export const supportProgram = [
  { title: "Complete session plan", text: "The full year mapped out before the first lesson." },
  { title: "Monthly test system", text: "A test every month so progress is never a guess." },
  { title: "December test", text: "A mid-session check on everything covered so far." },
  { title: "Grand test series", text: "Dated papers covering the syllabus stage by stage." },
  { title: "Pre-board", text: "A full rehearsal of the board examination." },
];

export type ClassGroup = {
  id: string;
  label: string;
  level: string;
  subjects: string[];
};

export const boardClasses: ClassGroup[] = [
  {
    id: "9",
    label: "Class 9",
    level: "Matric, Part I",
    subjects: [
      "English",
      "Urdu",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology",
      "Computer Science",
      "General Science",
      "Islamiat",
    ],
  },
  {
    id: "10",
    label: "Class 10",
    level: "Matric, Part II",
    subjects: [
      "English",
      "Urdu",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology",
      "Computer Science",
      "General Science",
      "Pakistan Studies",
    ],
  },
  {
    id: "11",
    label: "1st Year",
    level: "Intermediate, Part I",
    subjects: [
      "English",
      "Urdu",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology",
      "Computer Science",
      "Islamic Studies",
    ],
  },
  {
    id: "12",
    label: "2nd Year",
    level: "Intermediate, Part II",
    subjects: [
      "English",
      "Urdu",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology",
      "Statistics",
      "Psychology",
      "Pakistan Studies",
    ],
  },
];

export const materials = [
  {
    title: "Solved MCQs, full book",
    classes: ["9", "10", "11", "12"],
    text: "Objective questions for the whole textbook with answer keys.",
  },
  {
    title: "Chapter-wise test papers",
    classes: ["9", "10", "11", "12"],
    text: "Printable papers for each chapter, in more than one version.",
  },
  {
    title: "Half-book and full-book papers",
    classes: ["9", "10"],
    text: "Longer papers for revision before the board examination.",
  },
  {
    title: "Grand test series schedule",
    classes: ["9", "10"],
    text: "Session date sheet showing subject and syllabus for every test.",
  },
  {
    title: "Past paper MCQs",
    classes: ["9", "10"],
    text: "Objective questions collected from earlier board papers.",
  },
  {
    title: "Summer vacation packs",
    classes: ["school"],
    text: "Holiday work for school classes, planned subject by subject.",
  },
  {
    title: "Military College test MCQs",
    classes: ["forces"],
    text: "Solved MCQs for students preparing for entry tests.",
  },
] as const;
