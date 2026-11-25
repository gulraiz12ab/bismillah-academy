import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Faq, PageHero, SectionHead, Steps } from "@/components/Blocks";
import { ArrowIcon } from "@/components/Icons";
import { schoolLevels as levels } from "@/lib/site";

export const metadata: Metadata = {
  title: "School System",
  description: "School classes from Play Group to Matric at Bismillah Educational Complex, Bhowana.",
};

export default function SchoolPage() {
  return (
    <>
      <PageHero
        crumb="School"
        photo="school"
        title="School System"
        urdu="اسکول سسٹم"
        lead="A steady path from a child's first classroom to the Matric board examination."
      >
        <div className="btn-row">
          <Link href="/admissions" className="btn btn-primary">
            Admission enquiry <ArrowIcon />
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <SectionHead label="Classes" title="Four levels, one continuous record" />
          <div className="table-scroll">
            <table className="grid-table">
              <thead>
                <tr>
                  <th scope="col">Level</th>
                  <th scope="col">Classes</th>
                  <th scope="col">Main focus</th>
                </tr>
              </thead>
              <tbody>
                {levels.map((l) => (
                  <tr key={l.name}>
                    <th scope="row">{l.name}</th>
                    <td>{l.classes}</td>
                    <td>{l.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section-stone">
        <div className="wrap split">
          <div>
            <p className="label">Through the year</p>
            <h2>How progress is followed</h2>
            <p>
              Small, regular checks tell parents and teachers more than one large examination at the
              end of the year.
            </p>
          </div>
          <Steps
            items={[
              {
                title: "Teach from the textbook",
                text: "Lessons follow the prescribed books, with exercises completed in notebooks.",
              },
              {
                title: "Test each unit",
                text: "A written test follows the unit so that weak points are noticed early.",
              },
              {
                title: "Revise before examinations",
                text: "Longer papers bring the earlier chapters back before term and board exams.",
              },
              {
                title: "Keep learning in the holidays",
                text: "Summer packs give each class planned work to complete at home.",
              },
            ]}
          />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead label="Parents ask" title="Before you visit" />
          <Faq
            items={[
              {
                q: "How do I find out the fee for my child's class?",
                a: "Call or send a WhatsApp message on 0300-7980055 with the class name. The office will give you the current fee.",
              },
              {
                q: "What should I bring for admission?",
                a: "Bring the child's B-Form or birth certificate, the previous school's leaving certificate if there is one, recent photographs and a copy of the parent's CNIC. The office will confirm the final list.",
              },
              {
                q: "Can a student join in the middle of the session?",
                a: "Please ask the office. It depends on the class and the seats available.",
              },
            ]}
          />
        </div>
      </section>

      <CtaBand
        title="Ask about school admission"
        message="Assalam o Alaikum. I want information about school admission. Class:"
      />
    </>
  );
}
