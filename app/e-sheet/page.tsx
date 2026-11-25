import type { Metadata } from "next";
import { CtaBand, Faq, PageHero, SectionHead, Steps } from "@/components/Blocks";
import ESheetMaker from "@/components/ESheetMaker";
import "./esheet.css";

export const metadata: Metadata = {
  title: "E-Sheet Maker",
  description:
    "Make a free practice E-Sheet answer book in the board pattern with your school or academy's name and logo. Print-ready PDF.",
};

export default function ESheetPage() {
  return (
    <>
      <PageHero
        crumb="E-Sheet Maker"
        title="E-Sheet Maker for schools and academies"
        urdu="ای شیٹ"
        lead="Make a practice answer book in the board E-Sheet pattern, with your institute's name and logo on it. A print-ready PDF, free."
      />

      <section className="section">
        <div className="wrap">
          <ESheetMaker />
        </div>
      </section>

      <section className="section section-stone">
        <div className="wrap split">
          <div>
            <p className="label">What you get</p>
            <h2>The layout students will meet in the board hall</h2>
            <p>
              Practising on the real pattern means no student loses time on exam day working out
              where to write. The sheet keeps the board&rsquo;s order and markings, with your
              institute in place of the board.
            </p>
          </div>
          <Steps
            items={[
              {
                title: "Cover page",
                text: "Your logo and name, subject, date boxes, Roll No. and Paper Code bubbles, and instructions in English and Urdu.",
              },
              {
                title: "MCQ response page",
                text: "Real OMR bubbles for every MCQ, plus an award sheet for the examiner's marks.",
              },
              {
                title: "Answer pages",
                text: "Lined pages for each short question part and each long question, labelled Q. No. 2 (i) onwards.",
              },
              {
                title: "Board-style markings",
                text: "Corner marks, page QR codes, a barcode and a serial number on every page, and a rough work page at the end.",
              },
            ]}
          />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead label="Questions" title="About the E-Sheet" />
          <Faq
            items={[
              {
                q: "Why PDF and not Word?",
                a: "An E-Sheet only works if every circle, line and margin prints exactly where it should. A PDF prints the same on every computer and printer. A Word file moves when fonts or printer settings differ, and the bubble font would have to be installed on each computer. To change a sheet, simply make a new PDF here with different options.",
              },
              {
                q: "How do I print it?",
                a: "Print on A4 at 100% (Actual size), not \"Fit to page\". Double-sided printing matches the board booklet, which is why the page count is always even.",
              },
              {
                q: "Can I change the number of questions?",
                a: "Yes. Choose 10 to 30 MCQs, up to 4 short questions with 3 to 12 parts each, and up to 6 long questions with 1 to 4 pages each. The page count updates as you go.",
              },
              {
                q: "Is this an official board document?",
                a: "No. It is a practice answer book in the E-Sheet pattern for tests inside your own institute. It does not carry any board's name or monogram.",
              },
              {
                q: "Do you keep my logo or details?",
                a: "No. The PDF is made when you press the button and sent straight back to you. Nothing is stored on our side.",
              },
            ]}
          />
        </div>
      </section>

      <CtaBand
        title="Want the papers too?"
        text="More than 3,500 institutions use the Bismillah Test Series. Get it with your own name and monogram."
        message={
          "Assalam o Alaikum. I want the Bismillah Test Series for my institution.\nName:\nInstitution:\nCity:\nClasses:"
        }
      />
    </>
  );
}
