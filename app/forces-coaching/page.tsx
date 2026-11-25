import type { Metadata } from "next";
import { CtaBand, Faq, PageHero, SectionHead, Steps } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Pak Forces Coaching",
  description:
    "Preparation for Military College and forces entry tests at Bismillah Academy, Chiniot.",
};

const areas = [
  { title: "English", text: "Grammar, vocabulary and comprehension in objective form." },
  { title: "Mathematics", text: "Speed and accuracy in the middle class syllabus." },
  { title: "Urdu", text: "Language and textbook MCQs with answer keys." },
  { title: "Islamiat", text: "Class-wise solved MCQs for entry test revision." },
  { title: "General Science", text: "Core ideas asked as short objective questions." },
  { title: "Timed practice", text: "Objective papers attempted within a set time limit." },
];

export default function ForcesPage() {
  return (
    <>
      <PageHero
        crumb="Forces Coaching"
        photo="forces"
        title="Pak Forces Coaching"
        urdu="پاک فورسز کوچنگ"
        lead="For students who want to enter a Military College and serve Pakistan. Preparation starts in the middle classes."
      />

      <section className="section">
        <div className="wrap">
          <SectionHead label="Preparation areas" title="What students practise" />
          <ul className="principles principles-3">
            {areas.map((a) => (
              <li key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap split">
          <div>
            <p className="label">The route</p>
            <h2>From first practice to test day</h2>
            <p>
              Eligibility, dates and selection stages are set by each institution. Always check the
              official advertisement for the year in which you apply.
            </p>
          </div>
          <Steps
            items={[
              {
                title: "Check eligibility",
                text: "Confirm class, age limit and other conditions in the official notice.",
              },
              {
                title: "Build the basics",
                text: "Work through the syllabus subject by subject.",
              },
              {
                title: "Practise MCQs against the clock",
                text: "Timed objective papers build speed and calm.",
              },
              {
                title: "Prepare for the later stages",
                text: "Interview and medical requirements follow for shortlisted candidates.",
              },
            ]}
          />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead label="Questions" title="For students and parents" />
          <Faq
            items={[
              {
                q: "From which class can a student begin?",
                a: "Our solved MCQ material covers the middle classes, including Class 6, 7 and 8. Ask the office which batch suits your child.",
              },
              {
                q: "Does coaching guarantee selection?",
                a: "No coaching can guarantee selection. The college decides on the basis of its own test, interview and medical examination.",
              },
              {
                q: "When does the next batch start?",
                a: "Send a message on 0300-7980055 for the current batch dates.",
              },
            ]}
          />
        </div>
      </section>

      <CtaBand
        title="Start preparing"
        message="Assalam o Alaikum. I want details of Pak Forces coaching. Student's class:"
      />
    </>
  );
}
