/** E-Sheet options shared by the browser form and the PDF generator. */

export const LIMITS = {
  mcqs: [10, 30],
  shortQuestions: [1, 4],
  shortParts: [3, 12],
  longQuestions: [0, 6],
  longPages: [1, 4],
} as const;

export const DEFAULTS = {
  mcqs: 24,
  shortQuestions: 3,
  shortParts: 9,
  longQuestions: 5,
  longPages: 3,
} as const;

export type LayoutOptions = {
  mcqs: number;
  shortQuestions: number;
  shortParts: number;
  longQuestions: number;
  longPages: number;
};

/** Total pages: front, blank, MCQ page, blank, short answers, long answers, rough work; always even. */
export function pageCount(o: Omit<LayoutOptions, "mcqs">) {
  const short = Math.ceil((o.shortQuestions * o.shortParts) / 2);
  const n = 4 + short + o.longQuestions * o.longPages + 1;
  return n % 2 === 0 ? n : n + 1;
}
