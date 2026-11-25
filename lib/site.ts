/**
 * Every fact about the academy lives in this file.
 * Change a phone number, address or class list here and the whole site follows.
 */

export const site = {
  name: "Bismillah Academy",
  fullName: "Bismillah Educational Complex",
  tagline: "School System, Forces Academy and Test Series",
  formalName: "Bismillah Pak Forces Coaching & Educational Academy",
  description:
    "Bismillah Educational Complex, Chak No. 223 J/B, Bhowana (Chiniot): school classes, academy coaching, Pak Forces admission preparation and a chapter-wise test series for Punjab boards.",
  director: "Muhammad Usman Khichi",
  phoneDisplay: "0300-7980055",
  phoneIntl: "+923007980055",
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

export const programmes = [
  {
    href: "/school",
    title: "School System",
    urdu: "اسکول",
    range: "Play Group to Matric",
    text: "Early years through the board classes, with regular written tests and holiday work packs so that study does not stop when school closes.",
  },
  {
    href: "/academy",
    title: "Board Academy",
    urdu: "اکیڈمی",
    range: "Class 9 to 12",
    text: "Coaching for Matric and Intermediate students of the Punjab boards, built around the textbook, solved MCQs and timed papers.",
  },
  {
    href: "/test-series",
    title: "Test Series",
    urdu: "ٹیسٹ سیریز",
    range: "Students and institutions",
    text: "Chapter-wise, half-book, full-book and grand tests. Schools, colleges, academies and coaching centres can join the same schedule.",
  },
  {
    href: "/forces-coaching",
    title: "Pak Forces Coaching",
    urdu: "پاک فورسز",
    range: "Military College entry",
    text: "Preparation for Military College admission tests, with subject-wise solved MCQs for the middle classes.",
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
