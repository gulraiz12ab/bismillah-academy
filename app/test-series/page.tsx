import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Faq, PageHero, SectionHead, Stages, Steps } from "@/components/Blocks";
import TestPaper from "@/components/TestPaper";
import ClassExplorer from "@/components/ClassExplorer";
import { WhatsAppIcon } from "@/components/Icons";
import { site, supportProgram, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Test Series",
  description:
    "Bismillah Test Series for Punjab boards: chapter-wise, half-book, full-book and grand tests for students, schools and academies.",
};

const joinMessage =
  "Assalam o Alaikum. I want to join the Bismillah Test Series.\nName:\nInstitution:\nCity:\nClasses:";

export default function TestSeriesPage() {
  return (
    <>
      <PageHero
        crumb="Test Series"
        photo="exam"
        title="Bismillah Test Series"
        urdu="بسم اللہ ٹیسٹ سیریز"
        lead="A planned sequence of papers for Punjab board students, used by more than 3,500 institutions across Punjab. Institutions can receive it with their own name and monogram."
      >
        <div className="btn-row">
          <a
            className="btn btn-primary"
            href={whatsappLink(joinMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon /> Join the series
          </a>
        </div>
      </PageHero>

      <section className="section section-dark">
        <div className="wrap">
          <SectionHead label="Structure" title="Four stages across the session" />
          <Stages />
        </div>
      </section>

      <section className="section">
        <div className="wrap split split-center">
          <TestPaper />
          <div>
            <p className="label">Inside a paper</p>
            <h2>Every question in English and Urdu</h2>
            <p>
              Each paper opens with Darood-o-Salam and carries the line &ldquo;Islam was a
              super-power, Islam will be a super-power.&rdquo; A chapter test like this one has ten
              MCQs, short questions and a choice of long questions, in 50 minutes for 30 marks.
            </p>
            <p>
              Tarjama-tul-Quran has its own syllabus division in the grand test series, next to
              English, Urdu and the science subjects. MCQ solutions are sent on WhatsApp at{" "}
              {site.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-stone">
        <div className="wrap">
          <SectionHead
            label="For institutions"
            title="Bismillah Educational Support Program"
            text="BESP for Class 9 and Class 10. The session date sheet is free. Paid membership gives the complete session's papers with your institution's name and monogram."
          />
          <ol className="besp">
            {supportProgram.map((step, i) => (
              <li key={step.title}>
                <span>{String.fromCharCode(65 + i)}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="btn-row">
            <a
              className="btn btn-dark"
              href={whatsappLink(
                "Assalam o Alaikum. I want to register my institution for BESP.\nName:\nInstitution:\nCity:\nClasses:",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon /> Register for BESP
            </a>
            <Link href="/e-sheet" className="btn btn-line">
              Free E-Sheet Maker
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            label="Classes"
            title="Subjects by class"
            text="Select a class, then ask for its current date sheet."
          />
          <ClassExplorer purpose="series" />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="label">Joining</p>
            <h2>Four steps to the first test</h2>
            <p>
              The grand test date sheet lists the subject and chapters for every test day, so
              teachers can plan their lessons around it.
            </p>
          </div>
          <Steps
            items={[
              {
                title: "Send your introduction",
                text: "Message your name, institution, city and classes on WhatsApp.",
              },
              {
                title: "Join the official group",
                text: "Teachers are added to the academy's WhatsApp group for announcements.",
              },
              {
                title: "Receive the date sheet",
                text: "Match your lesson plan to the dates and chapters for the session.",
              },
              {
                title: "Hold the tests",
                text: "Begin with Darood-o-Salam, keep to the time limit and check papers promptly.",
              },
            ]}
          />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead label="Questions" title="About the series" />
          <Faq
            items={[
              {
                q: "Can an individual student join?",
                a: "Send a WhatsApp message with your class and subjects. The office will explain the options for individual students.",
              },
              {
                q: "Which medium are the papers in?",
                a: "Papers are bilingual. Every question is printed in English and in Urdu, so the same paper suits both mediums.",
              },
              {
                q: "How many marks is each test?",
                a: "It depends on the subject and stage. A 2025-26 Class 9 chapter test, for example, is 30 marks in 50 minutes. The date sheet for your class is the final reference.",
              },
              {
                q: "Can our school get the papers with its own name?",
                a: "Yes. Schools, colleges and academies can receive the test series with their own name and monogram through BESP membership.",
              },
              {
                q: "What is the fee?",
                a: "Ask on 0300-7980055 for the fee of the current session.",
              },
            ]}
          />
        </div>
      </section>

      <CtaBand
        title="Get this session's date sheet"
        text="Tell us the class, and whether you are a student or an institution."
        message="Assalam o Alaikum. Please send this session's test series date sheet. Class:"
      />
    </>
  );
}
